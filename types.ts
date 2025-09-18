export interface AnalysisResponse {
  category: string;
  summary: string;
  draft_response: string;
}

export type MessageRole = 'user' | 'assistant' | 'system';

export type AnalysisStatus = 'pending' | 'editing' | 'approved' | 'rejected';

export interface AnalysisContent {
  analysis: AnalysisResponse;
  status: AnalysisStatus;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string | AnalysisContent;
  isError?: boolean;
}
