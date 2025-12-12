import React, { useState } from 'react';
import type { Member } from '../types';

interface MemberListProps {
  members: Member[];
  onAddMember: (name: string) => void;
  onDeleteMember: (id: string) => void;
  onEditMember: (id: string, name: string) => void;
  onSelectMember: (id: string) => void;
  selectedMember: string;
  averageExpense: number;
  getMemberTotal: (id: string) => number;
}

const MemberList: React.FC<MemberListProps> = ({
  members,
  onAddMember,
  onDeleteMember,
  onEditMember,
  onSelectMember,
  selectedMember,
  averageExpense,
  getMemberTotal
}) => {
  const [newMemberName, setNewMemberName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const handleAddMember = () => {
    if (newMemberName.trim()) {
      onAddMember(newMemberName.trim());
      setNewMemberName('');
    }
  };

  const handleEdit = (member: Member) => {
    setEditingId(member.id);
    setEditName(member.name);
  };

  const handleSaveEdit = (id: string) => {
    if (editName.trim()) {
      onEditMember(id, editName.trim());
      setEditingId(null);
      setEditName('');
    }
  };

  const getCardColor = (memberId: string): { bg: string; text: string; border: string } => {
    const total = getMemberTotal(memberId);
    return averageExpense > total
      ? { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' }
      : { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' };
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-primary-500">
          Members
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            value={newMemberName}
            onChange={(e) => setNewMemberName(e.target.value)}
            placeholder="Enter member name"
            onKeyPress={(e) => e.key === 'Enter' && handleAddMember()}
            className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-0 transition"
          />
          <button
            onClick={handleAddMember}
            className="px-6 py-3 cursor-pointer bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition shadow-md hover:shadow-lg"
          >
            Add Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {members.map((member) => {
          const total = getMemberTotal(member.id);
          const cardColor = getCardColor(member.id);
          const isSelected = selectedMember === member.id;
          const isAboveAverage = averageExpense > total;

          return (
            <div
              key={member.id}
              className={`
                ${cardColor.bg} ${cardColor.text} ${cardColor.border}
                rounded-xl p-4 cursor-pointer transform transition-all duration-200
                border-2 hover:scale-[1.02] hover:shadow-lg
                ${isSelected ? 'ring-2 ring-primary-500 ring-offset-2' : ''}
              `}
              onClick={() => onSelectMember(member.id)}
            >
              <div className="flex justify-between items-start mb-3">
                {editingId === member.id ? (
                  <div className="flex flex-col gap-2 w-full">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSaveEdit(member.id);
                        }}
                        className="px-3 py-1 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition"
                      >
                        Save
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingId(null);
                        }}
                        className="px-3 py-1 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <h3 className="text-lg font-bold">{member.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-semibold px-2 py-1 rounded-full bg-white/50">
                          ${total.toFixed(2)}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${isAboveAverage ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
                          {isAboveAverage ? 'Above Avg' : 'Below Avg'}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(member);
                        }}
                        className="p-1.5 bg-white/50 rounded-lg hover:bg-white transition"
                        title="Edit member"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteMember(member.id);
                        }}
                        className="p-1.5 bg-white/50 rounded-lg hover:bg-white transition"
                        title="Delete member"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Expenses:</span>
                  <span className="font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Number of Expenses:</span>
                  <span className="font-bold">{member.expenses.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Status:</span>
                  <span className={`font-semibold ${isAboveAverage ? 'text-red-600' : 'text-green-600'}`}>
                    {isAboveAverage ? 'Owes Money' : 'Gets Money'}
                  </span>
                </div>
                {averageExpense > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Difference from Avg:</span>
                    <span className="font-bold">
                      ${Math.abs(total - averageExpense).toFixed(2)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {members.length === 0 && (
        <div className="text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
          <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0c-.66 0-1.293.103-1.879.29m2.121 9.9a5.5 5.5 0 01-7.621 2.109M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0c-.66 0-1.293.103-1.879.29m2.121 9.9a5.5 5.5 0 01-7.621 2.109" />
          </svg>
          <p className="text-gray-600">No members added yet. Add your first member above!</p>
        </div>
      )}
    </div>
  );
};

export default MemberList;