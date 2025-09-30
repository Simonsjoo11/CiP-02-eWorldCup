export interface Participant {
  id: number | bigint;
  name: string;
}

export interface Pairing<T = Participant> {
  a: T;
  b: T;
}
