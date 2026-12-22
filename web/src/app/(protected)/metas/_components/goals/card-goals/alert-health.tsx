import { GoalHealth } from '@/@types';
import s from './_card-goals.module.scss';
import {
  AlertCircleIcon,
  CalendarXIcon,
  CheckCircleIcon,
  TriangleAlertIcon,
} from 'lucide-react';

interface IAlertHealthProps {
  health: GoalHealth;
}

export const AlertHealth = ({ health }: IAlertHealthProps) => {
  const GOAL_STATUS_CONFIG = {
    ON_TRACK: {
      message: 'Sua meta está no caminho certo. Continue assim!',
      className: s.card__attention__success,
      icon: CheckCircleIcon,
    },
    AT_RISK: {
      message: 'Atenção! Seu progresso está abaixo do esperado.',
      className: s.card__attention__risk,
      icon: TriangleAlertIcon,
    },
    CRITICAL: {
      message: 'Sua meta está em situação crítica. Revise suas contribuições.',
      className: s.card__attention__critical,
      icon: AlertCircleIcon,
    },
    OVERDUE: {
      message: 'O prazo terminou e sua meta ainda não foi concluída.',
      className: s.card__attention__overdue,
      icon: CalendarXIcon,
    },
  };

  const statusConfig = GOAL_STATUS_CONFIG[health];
  const Icon = statusConfig.icon;

  return (
    <div className={`${s.card__attention} ${statusConfig.className}`}>
      <Icon size={20} />
      <span>{statusConfig.message}</span>
    </div>
  );
};
