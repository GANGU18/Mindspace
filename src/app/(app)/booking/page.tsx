'use client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { counselors } from '@/lib/data';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { CheckCircle, Clock } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Counselor = (typeof counselors)[0];

const availableTimes = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

export default function BookingPage() {
  const [selectedCounselor, setSelectedCounselor] = useState<Counselor | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleBookClick = (counselor: Counselor) => {
    setSelectedCounselor(counselor);
    setIsConfirmed(false);
    setSelectedDate(undefined);
    setSelectedTime(undefined);
  };
  
  const resetBooking = () => {
    setSelectedCounselor(null);
  }

  const handleConfirm = () => {
      if(!selectedDate || !selectedTime) return;
      setIsConfirmed(true);
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Book a Confidential Session</h1>
        <p className="text-muted-foreground">Choose a counselor that fits your needs. All sessions are private and secure.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {counselors.map((counselor) => (
          <Card key={counselor.id} className="flex flex-col transition-shadow hover:shadow-lg">
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={counselor.avatarUrl} alt={counselor.name} />
                <AvatarFallback>{counselor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <CardTitle>{counselor.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow text-center">
              <p className="text-sm text-muted-foreground mb-4">Specializes in:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {counselor.specialties.map((spec) => (
                  <Badge key={spec} variant="secondary">{spec}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => handleBookClick(counselor)}>
                Book Appointment
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedCounselor} onOpenChange={open => !open && resetBooking()}>
        <DialogContent className="sm:max-w-md">
          {isConfirmed ? (
             <div className="flex flex-col items-center text-center p-8">
                <CheckCircle className="h-16 w-16 text-accent mb-4" />
                <h2 className="text-2xl font-bold mb-2">Appointment Confirmed!</h2>
                <p className="text-muted-foreground">
                    Your session with <span className="font-semibold text-foreground">{selectedCounselor?.name}</span> is booked for <span className="font-semibold text-foreground">{selectedDate?.toLocaleDateString()}</span> at <span className="font-semibold text-foreground">{selectedTime}</span>. You will receive a confirmation email shortly.
                </p>
                <Button onClick={resetBooking} className="mt-6">Done</Button>
             </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Book with {selectedCounselor?.name}</DialogTitle>
                <DialogDescription>Select a date and time for your session.</DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-4">
                <div className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        fromDate={new Date()}
                        className="rounded-md border"
                    />
                </div>
                {selectedDate && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <Select onValueChange={setSelectedTime}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a time" />
                        </SelectTrigger>
                        <SelectContent>
                            {availableTimes.map(time => (
                                <SelectItem key={time} value={time}>{time}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={resetBooking}>Cancel</Button>
                <Button type="submit" onClick={handleConfirm} disabled={!selectedDate || !selectedTime}>Confirm Booking</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
