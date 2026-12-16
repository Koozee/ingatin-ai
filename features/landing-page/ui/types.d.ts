import type { ReactNode } from "react";

export interface ICTANavProps {
    href?: string;
    label?: string;
    variant?: "primary" | "secondary" | "accent";
    className?: string;
}

export interface ICardProps {
    title: string;
    description: string;
    time: string;
    dataAnim?: string;
}

export interface ISimpleChatProps {
    message: string;
    time: string;
    sender?: string;
    variant?: "default" | "step";
}

export interface IListReminderProps {
    description: string;
    info: string;
    typeortime: string;
    dataAnim?: string;
}

export interface IStepCardProps {
    stepNumber: string;
    title: string;
    message: string;
    time: string;
    sender: string;
    caption: string;
    dataAnim?: string;
}

export type FeatureCardVariant = "ivory" | "forest" | "sage";

export interface IFeatureCardProps {
    eyebrow: string;
    titleLines: string[];
    description: string;
    variant?: FeatureCardVariant;
    className?: string;
    dataAnim?: string;
    children?: ReactNode;
}

export type FeaturePreview =
    | {
          type: "categories";
          tags: string[];
          itemTitle: string;
          itemCategory: string;
      }
    | {
          type: "recurring";
          quote: string;
          schedule: string;
      }
    | {
          type: "overview";
          heading: string;
          primaryRow: { title: string; time: string };
          secondaryRow: { title: string; category: string };
      }
    | {
          type: "snooze";
          replyPrompt: string;
          confirmation: string;
      }
    | {
          type: "voice";
          label: string;
          duration: string;
          transcript: string;
      };

export interface IFeatureItem {
    id: string;
    eyebrow: string;
    titleLines: string[];
    description: string;
    variant: FeatureCardVariant;
    preview: FeaturePreview;
}

export interface IPrivacyPoint {
    id: string;
    title: string;
    description: string;
}

export interface IFaqItem {
    id: string;
    question: string;
    answer: string;
}

export interface IFaqAccordionProps {
    items: IFaqItem[];
}

export type SectionBgVariant = "cream" | "ivory" | "sage" | "forest";
export type SectionPaddingVariant = "default" | "hero";

export interface ISectionWrapperProps {
    id?: string;
    bg?: SectionBgVariant;
    padding?: SectionPaddingVariant;
    className?: string;
    containerClassName?: string;
    children: ReactNode;
}

export type SectionHeaderTone = "light" | "dark";
export type SectionHeaderSize = "default" | "display";

export interface ISectionHeaderProps {
    eyebrow: string;
    title: ReactNode;
    description?: string;
    tone?: SectionHeaderTone;
    size?: SectionHeaderSize;
    className?: string;
    titleClassName?: string;
    descriptionClassName?: string;
    dataAnim?: string;
    children?: ReactNode;
}
