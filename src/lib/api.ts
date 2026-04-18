import type {
  AdminStats,
  AdminUser,
  AuthTokenResponse,
  BookingFormData,
  BookingSubmission,
  CategoryId,
  GalleryItem,
  InquiryFormData,
  InquirySubmission,
  LoginCredentials,
  Service,
  TeamMember,
  Testimonial,
} from '@/types';

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://127.0.0.1:8000/api/v1').replace(/\/$/, '');

type QueryValue = string | number | boolean | null | undefined;
type ApiQuery = Record<string, QueryValue>;

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: BodyInit | object | null;
  query?: ApiQuery;
  token?: string | null;
}

export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(message: string, status: number, details: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

function buildUrl(path: string, query?: ApiQuery): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') {
        return;
      }

      url.searchParams.set(key, String(value));
    });
  }

  return url.toString();
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, query, token, ...rest } = options;
  const finalHeaders = new Headers(headers);

  if (token) {
    finalHeaders.set('Authorization', `Bearer ${token}`);
  }

  let payload: BodyInit | undefined;
  if (body !== undefined && body !== null) {
    if (body instanceof FormData || typeof body === 'string') {
      payload = body;
    } else {
      payload = JSON.stringify(body);
      finalHeaders.set('Content-Type', 'application/json');
    }
  }

  const response = await fetch(buildUrl(path, query), {
    ...rest,
    body: payload,
    headers: finalHeaders,
    cache: 'no-store',
  });

  if (!response.ok) {
    let details: unknown = null;

    try {
      details = await response.json();
    } catch {
      details = await response.text();
    }

    const message =
      typeof details === 'object' &&
      details !== null &&
      'detail' in details &&
      typeof (details as { detail?: unknown }).detail === 'string'
        ? (details as { detail: string }).detail
        : `Request failed with status ${response.status}`;

    throw new ApiError(message, response.status, details);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  return text ? (JSON.parse(text) as T) : (undefined as T);
}

export async function listServices(category?: CategoryId): Promise<Service[]> {
  return request<Service[]>('/services', { query: { category } });
}

export async function createService(payload: Omit<Service, 'id'>, token: string): Promise<Service> {
  return request<Service>('/services', { method: 'POST', body: payload, token });
}

export async function updateService(serviceId: number | string, payload: Partial<Omit<Service, 'id'>>, token: string): Promise<Service> {
  return request<Service>(`/services/${serviceId}`, { method: 'PUT', body: payload, token });
}

export async function deleteService(serviceId: number | string, token: string): Promise<void> {
  return request<void>(`/services/${serviceId}`, { method: 'DELETE', token });
}

export async function listTeamMembers(category?: CategoryId): Promise<TeamMember[]> {
  return request<TeamMember[]>('/team', { query: { category } });
}

export async function createTeamMember(payload: Omit<TeamMember, 'id'>, token: string): Promise<TeamMember> {
  return request<TeamMember>('/team', { method: 'POST', body: payload, token });
}

export async function updateTeamMember(memberId: number | string, payload: Partial<Omit<TeamMember, 'id'>>, token: string): Promise<TeamMember> {
  return request<TeamMember>(`/team/${memberId}`, { method: 'PUT', body: payload, token });
}

export async function deleteTeamMember(memberId: number | string, token: string): Promise<void> {
  return request<void>(`/team/${memberId}`, { method: 'DELETE', token });
}

export async function listTestimonials(category?: CategoryId, verifiedOnly = true): Promise<Testimonial[]> {
  return request<Testimonial[]>('/testimonials', {
    query: { category, verified_only: verifiedOnly },
  });
}

export async function createTestimonial(payload: Omit<Testimonial, 'id'>, token: string): Promise<Testimonial> {
  return request<Testimonial>('/testimonials', { method: 'POST', body: payload, token });
}

export async function updateTestimonial(testimonialId: number | string, payload: Partial<Omit<Testimonial, 'id'>>, token: string): Promise<Testimonial> {
  return request<Testimonial>(`/testimonials/${testimonialId}`, { method: 'PUT', body: payload, token });
}

export async function deleteTestimonial(testimonialId: number | string, token: string): Promise<void> {
  return request<void>(`/testimonials/${testimonialId}`, { method: 'DELETE', token });
}

export async function listGalleryItems(category?: CategoryId): Promise<GalleryItem[]> {
  return request<GalleryItem[]>('/gallery', { query: { category } });
}

export async function createGalleryItem(payload: Omit<GalleryItem, 'id'>, token: string): Promise<GalleryItem> {
  return request<GalleryItem>('/gallery', { method: 'POST', body: payload, token });
}

export async function updateGalleryItem(itemId: number | string, payload: Partial<Omit<GalleryItem, 'id'>>, token: string): Promise<GalleryItem> {
  return request<GalleryItem>(`/gallery/${itemId}`, { method: 'PUT', body: payload, token });
}

export async function deleteGalleryItem(itemId: number | string, token: string): Promise<void> {
  return request<void>(`/gallery/${itemId}`, { method: 'DELETE', token });
}

export async function createInquiry(payload: InquiryFormData & { category: CategoryId }): Promise<InquirySubmission> {
  return request<InquirySubmission>('/inquiries', { method: 'POST', body: payload });
}

export async function listInquiries(token: string): Promise<InquirySubmission[]> {
  return request<InquirySubmission[]>('/inquiries', { token });
}

export async function updateInquiryStatus(inquiryId: number | string, status: InquirySubmission['status'], token: string): Promise<InquirySubmission> {
  return request<InquirySubmission>(`/inquiries/${inquiryId}/status`, {
    method: 'PATCH',
    body: { status },
    token,
  });
}

export async function createBooking(payload: BookingFormData & { category: CategoryId }): Promise<BookingSubmission> {
  return request<BookingSubmission>('/bookings', { method: 'POST', body: payload });
}

export async function listBookings(token: string): Promise<BookingSubmission[]> {
  return request<BookingSubmission[]>('/bookings', { token });
}

export async function updateBookingStatus(bookingId: number | string, status: BookingSubmission['status'], token: string): Promise<BookingSubmission> {
  return request<BookingSubmission>(`/bookings/${bookingId}/status`, {
    method: 'PATCH',
    body: { status },
    token,
  });
}

export async function loginAdmin(credentials: LoginCredentials): Promise<AuthTokenResponse> {
  return request<AuthTokenResponse>('/auth/login', {
    method: 'POST',
    body: credentials,
  });
}

export async function readCurrentAdmin(token: string): Promise<AdminUser> {
  return request<AdminUser>('/auth/me', { token });
}

export async function getDashboardStats(token: string): Promise<AdminStats> {
  return request<AdminStats>('/dashboard/stats', { token });
}
