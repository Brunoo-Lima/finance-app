import { HTMLAttributes, ReactNode } from 'react';
import s from './_card.module.scss';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const Card = ({ children, className, ...props }: CardProps) => {
  return (
    <div className={`${s.card} ${className ?? ''}`} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={`${s.header} ${className ?? ''}`} {...props}>
      {children}
    </div>
  );
};

export const CardIcon = ({
  children,
  background,
  className,
}: {
  children: ReactNode;
  background?: string;
  className?: string;
}) => {
  return (
    <div
      className={`${s.icon} ${className ?? ''}`}
      style={{ backgroundColor: background }}
    >
      {children}
    </div>
  );
};

export const CardTitle = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => {
  return (
    <h3 className={`${s.title} ${className ?? ''}`} {...props}>
      {children}
    </h3>
  );
};

export const CardContent = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={`${s.content} ${className ?? ''}`} {...props}>
      {children}
    </div>
  );
};

export const CardDescription = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => {
  return (
    <p className={`${s.description} ${className ?? ''}`} {...props}>
      {children}
    </p>
  );
};
