import { RequestHandler } from 'express';
import { ReservationRequest, ReservationResponse } from '@shared/api';
import { generateConfirmationId, calculatePrice, getRoom } from './mock-data';

export const handleCreateReservation: RequestHandler = (req, res) => {
  try {
    const {
      roomId,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
      guestPhone,
      specialRequests
    } = req.body as ReservationRequest;

    // Validation
    if (!roomId || !checkIn || !checkOut || !guests || !guestName || !guestEmail || !guestPhone) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const room = getRoom(roomId);
    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }

    if (room.maxGuests < guests) {
      res.status(400).json({ error: 'Room capacity exceeded' });
      return;
    }

    // Calculate nights and total price
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      res.status(400).json({ error: 'Invalid check-in or check-out date' });
      return;
    }

    const totalPrice = calculatePrice(room.price, nights);
    const confirmationId = generateConfirmationId();

    const response: ReservationResponse = {
      confirmationId,
      status: 'confirmed',
      bookingDate: new Date().toISOString(),
      checkIn,
      checkOut,
      totalPrice,
      room
    };

    res.status(201).json(response);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
