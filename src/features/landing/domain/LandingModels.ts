export type RevealDelayClass = '' | 'delay-75' | 'delay-100' | 'delay-150' | 'delay-200' | 'delay-300';

export interface PracticeArea {
  readonly id: string;
  readonly icon: string;
  readonly title: string;
  readonly description: string;
  readonly delayClass: RevealDelayClass;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly delayClass: RevealDelayClass;
}

export interface OfficeAddress {
  readonly id: string;
  readonly icon: string;
  readonly buildingName?: string;
  readonly lines: readonly string[];
}

export interface NavigationLink {
  readonly label: string;
  readonly mobileLabel: string;
  readonly href: string;
}
