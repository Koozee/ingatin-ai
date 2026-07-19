import { ButtonHTMLAttributes } from "react";

export interface IButtonCTAProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label?: string;
    showArrow?: boolean;
}

export interface IButtonNavProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    href?: string;
    label?: string;
    children?: ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    className?: string;
}

export interface ICardProps {
    icon: string;
    title: string;
    description: string;
}