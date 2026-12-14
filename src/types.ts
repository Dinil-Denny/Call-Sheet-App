export interface Scene {
  id: string;
  sceneNumber: string;
  description: string;
  time: string;
}

export interface CastMember {
  id: string;
  name: string;
  character: string;
  callTime: string;
}

export interface CallSheet {
  date: string;
  location: string;
  generalCall: string;
  scenes: Scene[];
  cast: CastMember[];
}
