import { RequestHandler } from 'express';
import { SearchRequest, SearchResponse } from '@shared/api';
import { MOCK_ROOMS } from './mock-data';

export const handleSearch: RequestHandler = (req, res) => {
  try {
    const { checkIn, checkOut, guests, roomType } = req.query as Record<string, string>;

    if (!checkIn || !checkOut || !guests) {
      res.status(400).json({ error: 'Missing required parameters: checkIn, checkOut, guests' });
      return;
    }

    const guestCount = parseInt(guests, 10);
    if (isNaN(guestCount) || guestCount < 1) {
      res.status(400).json({ error: 'Invalid guests count' });
      return;
    }

    let results = MOCK_ROOMS.filter(room => room.maxGuests >= guestCount);

    if (roomType) {
      results = results.filter(room => room.id === roomType);
    }

    const resultsWithAvailability = results.map(room => ({
      ...room,
      availableCount: Math.floor(Math.random() * 3) + 1
    }));

    const response: SearchResponse = {
      rooms: resultsWithAvailability,
      totalResults: resultsWithAvailability.length
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
