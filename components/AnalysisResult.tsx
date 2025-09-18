import React, { useState, useEffect } from 'react';
import type { AnalysisResponse, AnalysisStatus } from '../types';
import { CategoryIcon, SummaryIcon, ResponseIcon, ClipboardIcon, CheckIcon, PencilIcon, CheckCircleIcon, XCircleIcon } from './icons';

interface AnalysisResultProps {
  result: AnalysisResponse;
  status: AnalysisStatus;
  onApprove: () => void;
  onReject: () => void;
  onEdit: () => void;
  onSaveEdit: (newResponse: string) => void;
  onCancelEdit: () => void;
}

const ResultCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; action?: React.ReactNode }> = ({ title, icon, children, action }) => (
    <div className="bg-white dark:bg-slate-800/50 rounded-lg shadow-md p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
                {icon}
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">{title}</h3>
            </div>
            {action}
        </div>
        <div className="text-slate-600 dark:text-slate-300">
            {children}
        </div>
    </div>
);


export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, status, onApprove, onReject, onEdit, onSaveEdit, onCancelEdit }) => {
  const [copied, setCopied] = useState(false);
  const [editedResponse, setEditedResponse] = useState(result.draft_response);

  useEffect(() => {
    // Reset local state if the parent component's result changes, e.g., for a new ticket.
    setEditedResponse(result.draft_response);
  }, [result.draft_response]);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.draft_response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleSave = () => {
    onSaveEdit(editedResponse);
  };

  const CopyButton = (
     <button 
        onClick={handleCopy}
        className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors disabled:opacity-50"
        aria-label="Copy response to clipboard"
        disabled={copied}
        >
        {copied ? <CheckIcon className="w-4 h-4 text-green-500" /> : <ClipboardIcon className="w-4 h-4" />}
        {copied ? 'Copied!' : 'Copy'}
     </button>
  );

  const renderResponseContent = () => {
    if (status === 'editing') {
        return (
            <textarea
                value={editedResponse}
                onChange={(e) => setEditedResponse(e.target.value)}
                className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 resize-y font-mono text-sm"
                rows={8}
                aria-label="Editable draft response"
            />
        );
    }
    return (
        <div className="bg-slate-100 dark:bg-slate-900/50 p-4 rounded-md whitespace-pre-wrap font-mono text-sm leading-6">
            {result.draft_response}
        </div>
    );
  };

  const renderResponseActions = () => {
      if (status === 'pending') {
          return (
              <div className="flex items-center gap-2 sm:gap-4 mt-4">
                  <button onClick={onApprove} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-md shadow-sm hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-offset-slate-900">
                    <CheckCircleIcon className="w-5 h-5"/> <span>Approve</span>
                  </button>
                   <button onClick={onEdit} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900">
                    <PencilIcon className="w-5 h-5"/> <span>Edit</span>
                  </button>
                  <button onClick={onReject} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-md shadow-sm hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:focus:ring-offset-slate-900">
                    <XCircleIcon className="w-5 h-5"/> <span>Reject</span>
                  </button>
              </div>
          );
      }
      if (status === 'editing') {
          return (
             <div className="flex items-center gap-4 mt-4">
                  <button onClick={handleSave} className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900">
                    Save Changes
                  </button>
                  <button onClick={onCancelEdit} className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:underline">
                    Cancel
                  </button>
              </div>
          )
      }
      return null;
  }
  
  const renderStatusBadge = () => {
      if (status === 'approved') {
          return <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold"><CheckCircleIcon className="w-5 h-5" /> Approved</div>
      }
      if (status === 'rejected') {
          return <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-semibold"><XCircleIcon className="w-5 h-5" /> Rejected</div>
      }
      return status !== 'editing' ? CopyButton : null;
  }

  return (
    <div className="space-y-4">
        <ResultCard title="Ticket Category" icon={<CategoryIcon className="w-6 h-6 text-indigo-500"/>}>
            <p className="text-base font-medium bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full inline-block">{result.category}</p>
        </ResultCard>

        <ResultCard title="Problem Summary" icon={<SummaryIcon className="w-6 h-6 text-teal-500"/>}>
            <p className="leading-relaxed">{result.summary}</p>
        </ResultCard>

        <ResultCard title="Generated Draft Response" icon={<ResponseIcon className="w-6 h-6 text-sky-500"/>} action={renderStatusBadge()}>
            {renderResponseContent()}
            {renderResponseActions()}
        </ResultCard>
    </div>
  );
};
