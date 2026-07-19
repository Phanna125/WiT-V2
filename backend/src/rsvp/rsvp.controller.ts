import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { WeddingService } from '../wedding/wedding.service';

/**
 * Public RSVP controller — no authentication required.
 * Guests access via their unique token: /api/rsvp/{token}
 */
@Controller('api/rsvp')
export class RsvpController {
  constructor(private readonly weddingService: WeddingService) {}

  /**
   * Get all guest portal data for a specific access token.
   */
  @Get(':token')
  async getGuestPortal(@Param('token') token: string) {
    return this.weddingService.getGuestPortalData(token);
  }

  /**
   * Submit RSVP responses for multiple events at once.
   */
  @Post(':token')
  async submitRsvp(
    @Param('token') token: string,
    @Body()
    body: {
      dietaryRestrictions?: string;
      notes?: string;
      eventRsvps: Array<{
        eventId: number;
        status: string;
        plusOneCount?: number;
      }>;
    },
  ) {
    return this.weddingService.submitRsvp(token, body);
  }
}
