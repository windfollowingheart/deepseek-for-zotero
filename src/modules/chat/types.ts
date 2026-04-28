/**
 * ZoteroClaw Chat - Message Types
 */

/**
 * WebSocket request types - sent from client to backend
 */
export type WSRequestType =
  | "FILL_AND_SEND"
  | "GET_HISTORY"
  | "GET_SESSIONS"
  | "NEW_CHAT"
  | "UPLOAD_FILE";

/**
 * WebSocket response types - received from backend
 */
export type WSResponseType =
  | "SESSIONS"
  | "HISTORY"
  | "NEW_CHAT_RESPONSE"
  | "FILE_UPLOAD_COMPLETE"
  | "STREAM_CHUNK"
  | "STREAM_END";

/**
 * Message role types - from backend
 */
export type MessageRole = "user" | "assistant" | "tool";

/**
 * UI message types - for rendering
 */
export type UIMessageType = "user" | "thinking" | "content" | "tool";

/**
 * File attachment structure - uses absolute file path
 */
export interface FileAttachment {
  name: string;
  type: string;
  size: number;
  path: string; // Absolute file path
  uploadStatus: "pending" | "uploading" | "complete" | "error"; // Upload status
}

/**
 * WebSocket request - sent from client to backend
 */
export interface WSRequest {
  type: WSRequestType;
  text?: string; // For FILL_AND_SEND request
  sessionId?: string; // For GET_HISTORY, NEW_CHAT request
  filePath?: string; // For UPLOAD_FILE request
}

/**
 * WebSocket chat message - received from backend during chat
 */
export interface WSChatMessage {
  session_id: string;
  id: string;
  role: MessageRole;
  content: string;
  reasoning_content?: string | null;
  finish?: boolean; // True indicates response is complete
  files?: BackendFile[];
}

/**
 * WebSocket response - received from backend
 */
export interface WSResponse {
  type: WSResponseType;
  sessionId?: string; // For HISTORY
  sessionIds?: string[]; // For SESSIONS
  messages?: HistoryMessage[]; // For HISTORY
  newSessionId?: string; // For NEW_CHAT_RESPONSE
  fileName?: string; // For FILE_UPLOAD_COMPLETE
  id?: string; // For STREAM_CHUNK and STREAM_END
  role?: MessageRole; // For STREAM_CHUNK
  content?: string; // For STREAM_CHUNK
  reasoning_content?: string; // For STREAM_CHUNK
}

/**
 * History message structure - from HISTORY response
 */
export interface HistoryMessage {
  role: MessageRole;
  content: string;
  reasoning_content?: string | null;
  file_attachments?: string[]; // File names
  timestamp?: string;
}

/**
 * Backend message structure - received from backend
 */
export interface BackendMessage {
  id: string;
  role: MessageRole;
  content: string;
  reasoning_content?: string | null;
  files?: BackendFile[];
}

/**
 * Backend file structure - file info from backend
 */
export interface BackendFile {
  name: string;
  path?: string;
  content?: string | null;
}

/**
 * User message structure - for internal use
 */
export interface UserMessage {
  session_id: string;
  user_query: string;
  attachments?: FileAttachment[];
}

/**
 * Agent message structure - for UI rendering
 */
export interface AgentMessage {
  message_id: string;
  session_id: string;
  message_type: UIMessageType;
  content: string;
  is_complete: boolean;
}

/**
 * Stored message - for session storage
 */
export interface StoredMessage {
  id: string;
  role: MessageRole;
  content: string;
  reasoning_content?: string | null;
  files?: BackendFile[];
}

/**
 * Chat session - contains all messages in a conversation
 */
export interface ChatSession {
  session_id: string;
  messages: StoredMessage[];
  created_at: Date;
}

/**
 * Message render state - for UI rendering
 */
export interface MessageRenderState {
  id: string;
  isCollapsed: boolean;
  isStreaming: boolean;
}

/**
 * Chat UI state
 */
export interface ChatUIState {
  currentSession: ChatSession | null;
  sessions: ChatSession[];
  inputValue: string;
  attachments: FileAttachment[];
  isLoading: boolean;
  isSending: boolean;
}
