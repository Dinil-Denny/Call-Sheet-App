export interface Scene {
  sceneNumber: string;
  description: string;
  time: string;
}

export interface CastMember {
  name: string;
  character: string;
  callTime: string;
}

export interface CallSheet {
  id: string;
  date: string;
  location: string;
  generalCall: string;
  scenes: Scene[];
  cast: CastMember[];
}
