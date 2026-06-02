import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import type { ScoreRecord } from '../types/auth';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  scores: ScoreRecord[];
  loading: boolean;
}

export default function ScoreHistory({ open, onOpenChange, scores, loading }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-amber-50 border-amber-300">
        <DialogHeader>
          <DialogTitle className="text-amber-900">Score History</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full bg-amber-200/50" />
            ))}
          </div>
        ) : scores.length === 0 ? (
          <p className="text-center text-amber-700 py-8">
            No scores yet — play a game!
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-amber-200">
                <TableHead className="text-amber-800">#</TableHead>
                <TableHead className="text-amber-800">Score</TableHead>
                <TableHead className="text-amber-800">Result</TableHead>
                <TableHead className="text-amber-800">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scores.map((s, i) => (
                <TableRow key={s.id} className="border-amber-100">
                  <TableCell className="text-amber-700">{i + 1}</TableCell>
                  <TableCell className={`font-medium ${s.score >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                    ${s.score}
                  </TableCell>
                  <TableCell>
                    {s.treasureFound ? (
                      <Badge className="bg-green-100 text-green-800 border-green-300 hover:bg-green-100">
                        Treasure Found!
                      </Badge>
                    ) : (
                      <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-300 hover:bg-red-100">
                        No Luck
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-amber-600 text-sm">
                    {new Date(s.playedAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </DialogContent>
    </Dialog>
  );
}
