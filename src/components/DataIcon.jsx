import {
  BookOpen,
  Bus,
  CalendarHeart,
  GraduationCap,
  Landmark,
  PenLine,
  ScanLine,
  School,
  ShoppingCart,
  Sparkles,
  Users,
} from 'lucide-react';

const ICONS = {
  PenLine,
  BookOpen,
  Bus,
  ShoppingCart,
  ScanLine,
  GraduationCap,
  Landmark,
  Users,
  School,
  CalendarHeart,
};

export function DataIcon({ name, ...props }) {
  const Component = ICONS[name] || Sparkles;
  return <Component {...props} />;
}
