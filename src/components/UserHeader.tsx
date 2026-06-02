import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import type { AuthUser } from '../types/auth';

interface Props {
  user: AuthUser;
  onSignOut: () => void;
  onShowHistory: () => void;
}

export default function UserHeader({ user, onSignOut, onShowHistory }: Props) {
  const initials = user.username.slice(0, 2).toUpperCase();

  return (
    <div className="absolute top-4 right-4 flex items-center gap-2">
      <Avatar className="h-8 w-8 bg-amber-600">
        <AvatarFallback className="bg-amber-600 text-white text-xs">{initials}</AvatarFallback>
      </Avatar>
      <Badge variant="secondary" className="bg-amber-200 text-amber-900 border-amber-300">
        {user.username}
      </Badge>
      <Button
        variant="ghost"
        size="sm"
        onClick={onShowHistory}
        className="text-amber-700 hover:text-amber-900 hover:bg-amber-200"
      >
        History
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={onSignOut}
        className="text-amber-700 hover:text-amber-900 hover:bg-amber-200"
      >
        Sign Out
      </Button>
    </div>
  );
}
