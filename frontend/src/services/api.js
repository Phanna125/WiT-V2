// ============================================================
// MOCK API SERVICE — Full demo mode, no backend required
// Deploy on Vercel with complete realistic wedding data
// ============================================================

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

// ==================== MOCK DATA STORE ====================
let mockWedding = {
  id: 1, userId: 1, title: 'Sokha & Chanthou Wedding',
  groomName: 'Sokha', brideName: 'Chanthou',
  weddingDate: '2026-10-26', venue: 'Sokha Hotel & Residence, Phnom Penh',
  description: 'A beautiful fusion of Khmer traditional ceremony and modern celebration under the stars.',
  budgetCap: 25000, coverImageUrl: '',
  createdAt: '2026-01-15T08:00:00Z', updatedAt: '2026-07-29T08:00:00Z',
};

let mockGuests = [
  { id: 1, weddingId: 1, fullName: 'Dara Vin', phone: '012 345 678', email: 'dara@email.com', groupName: 'Family', tableNumber: 'Royal Table 1', dietaryRestrictions: '', plusOneAllowed: true, accessToken: 'demo', notes: 'Best man', angPao: 200, createdAt: '2026-06-01' },
  { id: 2, weddingId: 1, fullName: 'Sreymom Heng', phone: '098 765 432', email: 'sreymom@email.com', groupName: 'Family', tableNumber: 'Royal Table 1', dietaryRestrictions: 'Vegetarian', plusOneAllowed: false, accessToken: 'abc123', notes: 'Maid of honor', angPao: 150, createdAt: '2026-06-02' },
  { id: 3, weddingId: 1, fullName: 'Virak Chhun', phone: '077 111 222', email: 'virak@email.com', groupName: 'Friends', tableNumber: 'Table 2', dietaryRestrictions: '', plusOneAllowed: true, accessToken: 'def456', notes: 'University friend', angPao: 100, createdAt: '2026-06-03' },
  { id: 4, weddingId: 1, fullName: 'Bopha Lim', phone: '069 333 444', email: 'bopha@email.com', groupName: 'Friends', tableNumber: 'Table 2', dietaryRestrictions: '', plusOneAllowed: false, accessToken: 'ghi789', notes: '', angPao: 50, createdAt: '2026-06-04' },
  { id: 5, weddingId: 1, fullName: 'Chanthy Ros', phone: '015 555 666', email: 'chanthy@email.com', groupName: 'Colleagues', tableNumber: 'Table 3', dietaryRestrictions: 'No shellfish', plusOneAllowed: true, accessToken: 'jkl012', notes: 'Office manager', angPao: 100, createdAt: '2026-06-05' },
  { id: 6, weddingId: 1, fullName: 'Pisey Keo', phone: '016 777 888', email: 'pisey@email.com', groupName: 'Colleagues', tableNumber: 'Table 3', dietaryRestrictions: '', plusOneAllowed: false, accessToken: 'mno345', notes: '', angPao: 75, createdAt: '2026-06-06' },
  { id: 7, weddingId: 1, fullName: 'Narith Som', phone: '011 999 000', email: 'narith@email.com', groupName: 'Family', tableNumber: 'Royal Table 1', dietaryRestrictions: '', plusOneAllowed: true, accessToken: 'pqr678', notes: 'Uncle from Siem Reap', angPao: 300, createdAt: '2026-06-07' },
  { id: 8, weddingId: 1, fullName: 'Mealea Tith', phone: '078 222 333', email: 'mealea@email.com', groupName: 'Friends', tableNumber: 'Table 4', dietaryRestrictions: 'Halal', plusOneAllowed: false, accessToken: 'stu901', notes: '', angPao: 0, createdAt: '2026-06-08' },
  { id: 9, weddingId: 1, fullName: 'Sovannara Prak', phone: '017 444 555', email: '', groupName: 'Family', tableNumber: 'Royal Table 1', dietaryRestrictions: '', plusOneAllowed: true, accessToken: 'vwx234', notes: 'Grandmother', angPao: 500, createdAt: '2026-06-09' },
  { id: 10, weddingId: 1, fullName: 'Rachana Thong', phone: '070 666 777', email: 'rachana@email.com', groupName: 'Friends', tableNumber: '', dietaryRestrictions: '', plusOneAllowed: false, accessToken: 'yz0567', notes: '', angPao: 0, createdAt: '2026-06-10' },
];

let mockEvents = [
  { id: 1, weddingId: 1, name: 'Hai Goan Gomloh (Hair Cutting)', description: 'Traditional Khmer hair cutting ceremony to symbolize the beginning of the wedding rituals.', location: 'Sokha Hotel Grand Ballroom', address: 'Street 168, Phnom Penh', startTime: '2026-10-26T07:00:00', endTime: '2026-10-26T09:00:00', eventOrder: 1, latitude: 11.5564, longitude: 104.9282, icon: 'crown', color: '#FFD166' },
  { id: 2, weddingId: 1, name: 'Monk Blessing Ceremony', description: 'Buddhist monks offer prayers and blessings for the couple. Guests are invited to join the prayer circle.', location: 'Sokha Hotel Garden Pavilion', address: 'Street 168, Phnom Penh', startTime: '2026-10-26T09:30:00', endTime: '2026-10-26T11:00:00', eventOrder: 2, latitude: 11.5564, longitude: 104.9282, icon: 'sparkles', color: '#FF6584' },
  { id: 3, weddingId: 1, name: 'Gaat Sah (Knot-Tying)', description: 'Sacred knot-tying ceremony where family elders bind the couple\'s hands with red thread as a blessing.', location: 'Sokha Hotel Grand Ballroom', address: 'Street 168, Phnom Penh', startTime: '2026-10-26T11:30:00', endTime: '2026-10-26T13:00:00', eventOrder: 3, latitude: 11.5564, longitude: 104.9282, icon: 'heart', color: '#4ECDC4' },
  { id: 4, weddingId: 1, name: 'Grand Evening Reception & Dinner', description: 'Elegant gala dinner with live music, traditional Khmer dance performances, and the grand couple entrance.', location: 'Sokha Hotel Rooftop Sky Lounge', address: 'Street 168, Phnom Penh', startTime: '2026-10-26T18:00:00', endTime: '2026-10-26T23:00:00', eventOrder: 4, latitude: 11.5564, longitude: 104.9282, icon: 'party-popper', color: '#9D4EDD' },
];

let mockBudgetItems = [
  { id: 1, weddingId: 1, category: 'Venue', description: 'Sokha Hotel Grand Ballroom Rental', vendorName: 'Sokha Hotel', estimatedCost: 5000, actualCost: 4800, paidStatus: 'PAID', dueDate: '2026-08-01', contributor: "Groom's Family", notes: '' },
  { id: 2, weddingId: 1, category: 'Catering', description: 'Premium Khmer & International Buffet (150 pax)', vendorName: 'Royal Catering Co.', estimatedCost: 7500, actualCost: 7200, paidStatus: 'DEPOSIT', dueDate: '2026-09-15', contributor: "Bride's Family", notes: '50% deposit paid' },
  { id: 3, weddingId: 1, category: 'Photography', description: 'Full Day Photography + Pre-wedding Shoot', vendorName: 'Moments Studio', estimatedCost: 2000, actualCost: 2000, paidStatus: 'PAID', dueDate: '2026-07-01', contributor: 'Couple', notes: '' },
  { id: 4, weddingId: 1, category: 'Videography', description: 'Same Day Edit + Full Cinematic Video', vendorName: 'CineWed Productions', estimatedCost: 1800, actualCost: 0, paidStatus: 'UNPAID', dueDate: '2026-10-20', contributor: 'Couple', notes: '' },
  { id: 5, weddingId: 1, category: 'Flowers', description: 'Venue Floral Arrangements + Bouquets', vendorName: 'Bloom & Petal', estimatedCost: 1200, actualCost: 1100, paidStatus: 'PAID', dueDate: '2026-09-01', contributor: "Bride's Family", notes: '' },
  { id: 6, weddingId: 1, category: 'Music/DJ', description: 'Live Band + DJ Night Set', vendorName: 'PP Sound', estimatedCost: 1500, actualCost: 800, paidStatus: 'PARTIAL', dueDate: '2026-10-15', contributor: "Groom's Family", notes: 'Band deposit paid' },
  { id: 7, weddingId: 1, category: 'Attire', description: 'Traditional Khmer Outfits (3 Sets) + Western Gown', vendorName: 'Royal Silk Atelier', estimatedCost: 3000, actualCost: 2800, paidStatus: 'PAID', dueDate: '2026-08-15', contributor: 'Couple', notes: '' },
  { id: 8, weddingId: 1, category: 'Decor', description: 'Stage Decoration + LED Backdrop + Table Centerpieces', vendorName: 'Dream Decor', estimatedCost: 2000, actualCost: 0, paidStatus: 'UNPAID', dueDate: '2026-10-01', contributor: "Groom's Family", notes: '' },
];

let mockSeatingTables = [
  { id: 1, weddingId: 1, tableName: 'Royal Table 1', capacity: 10, shape: 'ROUND', positionX: 300, positionY: 60 },
  { id: 2, weddingId: 1, tableName: 'Table 2', capacity: 8, shape: 'ROUND', positionX: 80, positionY: 200 },
  { id: 3, weddingId: 1, tableName: 'Table 3', capacity: 8, shape: 'ROUND', positionX: 520, positionY: 200 },
  { id: 4, weddingId: 1, tableName: 'Table 4', capacity: 8, shape: 'ROUND', positionX: 300, positionY: 340 },
];

let mockAnnouncements = [
  { id: 1, weddingId: 1, title: 'Shuttle Bus Transportation', message: 'Free shuttle buses will depart from Phnom Penh Grand Hotel Lobby directly to Sokha Hotel at 6:00 AM and 5:00 PM.', channel: 'ALL', isPinned: true, sentAt: '2026-10-20T08:00:00Z', createdAt: '2026-10-20T08:00:00Z' },
  { id: 2, weddingId: 1, title: 'Dress Code & Theme', message: 'Elegant Cocktail & Pastel Warm Tones. Comfortable footwear recommended for garden photo sessions!', channel: 'ALL', isPinned: false, sentAt: '2026-10-18T10:00:00Z', createdAt: '2026-10-18T10:00:00Z' },
  { id: 3, weddingId: 1, title: 'After-Party at Rooftop Lounge', message: 'Join us at the Rooftop Sky Lounge starting midnight for music, cocktails, and late-night snacks! DJ set by PP Sound.', channel: 'ALL', isPinned: false, sentAt: '2026-10-22T14:00:00Z', createdAt: '2026-10-22T14:00:00Z' },
];

let mockPaymentQrCodes = [
  { id: 1, weddingId: 1, bankName: 'ABA Bank', accountName: 'SOKHA VIN', accountNumber: '001 234 567', qrImageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/QR_code_for_mobile_English_Wikipedia.svg/220px-QR_code_for_mobile_English_Wikipedia.svg.png', description: 'Preferred: ABA Pay / KHQR', isPrimary: true },
  { id: 2, weddingId: 1, bankName: 'Wing Bank', accountName: 'SOKHA VIN', accountNumber: '098 765 432', qrImageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/QR_code_for_mobile_English_Wikipedia.svg/220px-QR_code_for_mobile_English_Wikipedia.svg.png', description: 'Wing Transfer', isPrimary: false },
];

let mockAudioGuestbook = [];
let mockMediaUploads = [];
let nextId = 1000;

// ==================== MOCK API SERVICE ====================
class MockApiService {
  getToken() { return localStorage.getItem('wedding_token'); }
  setToken(token) { localStorage.setItem('wedding_token', token); }
  clearToken() { localStorage.removeItem('wedding_token'); localStorage.removeItem('wedding_user'); }

  // ==================== Auth ====================
  async register(email, password, fullName) {
    await delay(400);
    const data = { id: 1, email, fullName, token: 'demo-jwt-token-mock' };
    this.setToken(data.token);
    localStorage.setItem('wedding_user', JSON.stringify(data));
    return data;
  }

  async login(email, password) {
    await delay(400);
    const data = { id: 1, email, fullName: 'Sokha Vin', token: 'demo-jwt-token-mock' };
    this.setToken(data.token);
    localStorage.setItem('wedding_user', JSON.stringify(data));
    return data;
  }

  logout() { this.clearToken(); window.location.href = '/login'; }

  getUser() {
    const user = localStorage.getItem('wedding_user');
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated() { return !!this.getToken(); }

  // ==================== Weddings ====================
  async getWeddings() { await delay(); return [mockWedding]; }
  async getWedding(id) { await delay(); return { ...mockWedding }; }

  async createWedding(wedding) {
    await delay();
    mockWedding = { ...mockWedding, ...wedding, id: 1 };
    return { ...mockWedding };
  }

  async updateWedding(id, wedding) {
    await delay();
    mockWedding = { ...mockWedding, ...wedding };
    return { ...mockWedding };
  }

  async deleteWedding(id) { await delay(); return null; }

  async getDashboardStats(weddingId) {
    await delay();
    const totalGuests = mockGuests.length;
    const totalAttending = mockGuests.filter(g => g.tableNumber).length;
    const totalDeclined = 1;
    const totalPending = totalGuests - totalAttending - totalDeclined;
    const totalPlusOnes = mockGuests.filter(g => g.plusOneAllowed).length;
    const totalActualSpent = mockBudgetItems.reduce((s, b) => s + (b.actualCost || 0), 0);
    const budgetCap = mockWedding.budgetCap || 25000;
    const perHeadCost = totalAttending > 0 ? totalActualSpent / (totalAttending + totalPlusOnes) : 0;

    const contributorTotals = {};
    mockBudgetItems.forEach(b => {
      if (b.contributor && b.actualCost > 0) {
        contributorTotals[b.contributor] = (contributorTotals[b.contributor] || 0) + b.actualCost;
      }
    });

    const eventStats = mockEvents.map(ev => ({
      eventId: ev.id, eventName: ev.name,
      attending: Math.floor(totalAttending * 0.8),
      declined: totalDeclined,
      pending: totalPending,
    }));

    return {
      totalGuests, totalAttending, totalDeclined, totalPending, totalPlusOnes,
      totalActualSpent, budgetCap, perHeadCost, contributorTotals, eventStats,
      mediaCount: mockMediaUploads.length + 5,
      audioCount: mockAudioGuestbook.length + 3,
    };
  }

  // ==================== Guests ====================
  async getGuests(weddingId) { await delay(); return [...mockGuests]; }

  async createGuest(weddingId, guest) {
    await delay();
    const newGuest = { ...guest, id: ++nextId, weddingId: 1, accessToken: 'tok' + nextId, createdAt: new Date().toISOString() };
    mockGuests.push(newGuest);
    return { ...newGuest };
  }

  async updateGuest(weddingId, guestId, guest) {
    await delay();
    mockGuests = mockGuests.map(g => g.id === guestId ? { ...g, ...guest } : g);
    return mockGuests.find(g => g.id === guestId);
  }

  async deleteGuest(weddingId, guestId) {
    await delay();
    mockGuests = mockGuests.filter(g => g.id !== guestId);
    return null;
  }

  async assignGuestEvents(weddingId, guestId, eventIds) { await delay(); return { success: true }; }

  // ==================== Events ====================
  async getEvents(weddingId) { await delay(); return [...mockEvents]; }

  async createEvent(weddingId, event) {
    await delay();
    const newEvent = { ...event, id: ++nextId, weddingId: 1 };
    mockEvents.push(newEvent);
    return { ...newEvent };
  }

  async updateEvent(weddingId, eventId, event) {
    await delay();
    mockEvents = mockEvents.map(e => e.id === eventId ? { ...e, ...event } : e);
    return mockEvents.find(e => e.id === eventId);
  }

  async deleteEvent(weddingId, eventId) {
    await delay();
    mockEvents = mockEvents.filter(e => e.id !== eventId);
    return null;
  }

  // ==================== RSVP (Public Guest Portal) ====================
  async getGuestPortal(token) {
    await delay(500);
    const guest = mockGuests.find(g => g.accessToken === token) || mockGuests[0];
    return {
      guest,
      wedding: { ...mockWedding },
      events: [...mockEvents],
      rsvps: mockEvents.map(e => ({ eventId: e.id, status: 'PENDING' })),
      paymentQrCodes: [...mockPaymentQrCodes],
      announcements: [...mockAnnouncements],
      tables: [...mockSeatingTables],
      albums: [],
    };
  }

  async submitRsvp(token, rsvpData) {
    await delay(500);
    return { success: true, message: 'RSVP submitted successfully' };
  }

  // ==================== Budget ====================
  async getBudgetItems(weddingId) { await delay(); return [...mockBudgetItems]; }

  async createBudgetItem(weddingId, item) {
    await delay();
    const newItem = { ...item, id: ++nextId, weddingId: 1 };
    mockBudgetItems.push(newItem);
    return { ...newItem };
  }

  async updateBudgetItem(weddingId, itemId, item) {
    await delay();
    mockBudgetItems = mockBudgetItems.map(b => b.id === itemId ? { ...b, ...item } : b);
    return mockBudgetItems.find(b => b.id === itemId);
  }

  async deleteBudgetItem(weddingId, itemId) {
    await delay();
    mockBudgetItems = mockBudgetItems.filter(b => b.id !== itemId);
    return null;
  }

  // ==================== Seating ====================
  async getSeatingTables(weddingId) { await delay(); return [...mockSeatingTables]; }

  async createSeatingTable(weddingId, table) {
    await delay();
    const newTable = { ...table, id: ++nextId, weddingId: 1, positionX: 200, positionY: 200 };
    mockSeatingTables.push(newTable);
    return { ...newTable };
  }

  async updateSeatingTable(weddingId, tableId, table) {
    await delay();
    mockSeatingTables = mockSeatingTables.map(t => t.id === tableId ? { ...t, ...table } : t);
    return mockSeatingTables.find(t => t.id === tableId);
  }

  async deleteSeatingTable(weddingId, tableId) {
    await delay();
    mockSeatingTables = mockSeatingTables.filter(t => t.id !== tableId);
    return null;
  }

  // ==================== Media ====================
  async uploadAudio(weddingId, file, guestName, guestId, duration) {
    await delay(600);
    const entry = { id: ++nextId, weddingId: 1, guestName: guestName || 'Guest', duration: duration || '0:15', fileUrl: URL.createObjectURL(file), createdAt: new Date().toISOString() };
    mockAudioGuestbook.push(entry);
    return entry;
  }

  async getAudioGuestbook(weddingId) { await delay(); return [...mockAudioGuestbook]; }

  async uploadMedia(weddingId, file, guestName, guestId, caption) {
    await delay(600);
    const entry = { id: ++nextId, weddingId: 1, guestName: guestName || 'Guest', caption: caption || '', fileUrl: URL.createObjectURL(file), type: file.type.startsWith('video') ? 'VIDEO' : 'IMAGE', createdAt: new Date().toISOString() };
    mockMediaUploads.push(entry);
    return entry;
  }

  async getMediaUploads(weddingId) { await delay(); return [...mockMediaUploads]; }

  // ==================== Announcements ====================
  async getAnnouncements(weddingId) { await delay(); return [...mockAnnouncements]; }

  async createAnnouncement(weddingId, announcement) {
    await delay();
    const newAnn = { ...announcement, id: ++nextId, weddingId: 1, isPinned: false, sentAt: new Date().toISOString(), createdAt: new Date().toISOString() };
    mockAnnouncements.unshift(newAnn);
    return { ...newAnn };
  }

  async deleteAnnouncement(weddingId, announcementId) {
    await delay();
    mockAnnouncements = mockAnnouncements.filter(a => a.id !== announcementId);
    return null;
  }

  // ==================== Payment QR ====================
  async getPaymentQrCodes(weddingId) { await delay(); return [...mockPaymentQrCodes]; }

  async createPaymentQrCode(weddingId, qrCode) {
    await delay();
    const newQr = { ...qrCode, id: ++nextId, weddingId: 1 };
    mockPaymentQrCodes.push(newQr);
    return { ...newQr };
  }

  async updatePaymentQrCode(weddingId, qrId, qrCode) {
    await delay();
    mockPaymentQrCodes = mockPaymentQrCodes.map(q => q.id === qrId ? { ...q, ...qrCode } : q);
    return mockPaymentQrCodes.find(q => q.id === qrId);
  }

  async deletePaymentQrCode(weddingId, qrId) {
    await delay();
    mockPaymentQrCodes = mockPaymentQrCodes.filter(q => q.id !== qrId);
    return null;
  }
}

const api = new MockApiService();
export default api;
