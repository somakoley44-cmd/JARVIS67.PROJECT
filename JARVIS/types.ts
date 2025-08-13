
export enum MessageSender {
  USER = 'user',
  JARVIS = 'jarvis',
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: MessageSender;
  sources?: GroundingSource[];
}
