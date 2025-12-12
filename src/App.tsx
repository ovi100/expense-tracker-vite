import React, { useState, useEffect } from 'react';
import type { Member, Expense } from './types';
import MemberList from './components/MemberList';
import ExpenseForm from './components/ExpenseForm';
import Summary from './components/Summary';
import { getStorage, setStorage } from './utils/storage';
import './App.css';

const App: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [selectedMember, setSelectedMember] = useState<string>('');
  const [totalExpenses, setTotalExpenses] = useState<number>(0);
  const [averageExpense, setAverageExpense] = useState<number>(0);

  useEffect(() => {
    const savedData = getStorage();
    if (savedData && savedData.members) {
      setMembers(savedData.members);
      calculateTotals(savedData.members);
    }
  }, []);

  useEffect(() => {
    setStorage({ members });
    calculateTotals(members);
  }, [members]);

  const calculateTotals = (memberList: Member[]) => {
    const total = memberList.reduce(
      (sum, member) => sum + member.expenses.reduce((expSum, exp) => expSum + exp.amount, 0),
      0
    );
    setTotalExpenses(total);
    setAverageExpense(memberList.length > 0 ? total / memberList.length : 0);
  };

  const addMember = (name: string) => {
    const newMember: Member = {
      id: Date.now().toString(),
      name,
      expenses: []
    };
    setMembers([...members, newMember]);
  };

  const deleteMember = (id: string) => {
    setMembers(members.filter(member => member.id !== id));
  };

  const editMember = (id: string, newName: string) => {
    setMembers(
      members.map(member =>
        member.id === id ? { ...member, name: newName } : member
      )
    );
  };

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString()
    };

    setMembers(
      members.map(member =>
        member.id === expense.memberId
          ? { ...member, expenses: [...member.expenses, newExpense] }
          : member
      )
    );
  };

  const deleteExpense = (memberId: string, expenseId: string) => {
    setMembers(
      members.map(member =>
        member.id === memberId
          ? { ...member, expenses: member.expenses.filter(exp => exp.id !== expenseId) }
          : member
      )
    );
  };

  const editExpense = (memberId: string, expenseId: string, updatedExpense: Partial<Expense>) => {
    setMembers(
      members.map(member =>
        member.id === memberId
          ? {
            ...member,
            expenses: member.expenses.map(exp =>
              exp.id === expenseId ? { ...exp, ...updatedExpense } : exp
            )
          }
          : member
      )
    );
  };

  const getMemberTotalExpenses = (memberId: string): number => {
    const member = members.find(m => m.id === memberId);
    return member ? member.expenses.reduce((sum, exp) => sum + exp.amount, 0) : 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 drop-shadow-lg">
            Expense Tracker
          </h1>
          <p className="text-xl text-blue-100">
            Roommates: {members.length} {members.length === 1 ? 'person' : 'people'}
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
            {/* Left Panel - Member List */}
            <div className="">
              <MemberList
                members={members}
                onAddMember={addMember}
                onDeleteMember={deleteMember}
                onEditMember={editMember}
                onSelectMember={setSelectedMember}
                selectedMember={selectedMember}
                averageExpense={averageExpense}
                getMemberTotal={getMemberTotalExpenses}
              />
            </div>

            {/* Right Panel - Expense Form and Summary */}
            <div className="col-span-2 space-y-6">
              {selectedMember ? (
                <div className="bg-gray-50 rounded-xl p-6 shadow-inner">
                  <ExpenseForm
                    member={members.find(m => m.id === selectedMember)}
                    onAddExpense={addExpense}
                    onDeleteExpense={deleteExpense}
                    onEditExpense={editExpense}
                  />
                </div>
              ) : (
                <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-xl p-8 text-center shadow-inner border-2 border-dashed border-blue-200">
                  <div className="text-blue-500 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                    Select a Member
                  </h3>
                  <p className="text-gray-600">
                    Choose a member from the list to start adding their expenses
                  </p>
                </div>
              )}

              <Summary
                members={members}
                totalExpenses={totalExpenses}
                averageExpense={averageExpense}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;