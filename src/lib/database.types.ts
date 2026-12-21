export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = 'employee' | 'supervisor' | 'hr'

export type RequestStatus =
  | 'draft'
  | 'submitted'
  | 'checked'
  | 'verified'
  | 'approved'
  | 'returned'
  | 'rejected'
  | 'cancelled'

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          name: string
          email: string | null
          role: UserRole
          manager_id: string | null
          created_at: string
        }
        Insert: {
          id: string
          name: string
          email?: string | null
          role?: UserRole
          manager_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string | null
          role?: UserRole
          manager_id?: string | null
          created_at?: string
        }
      }
      leave_requests: {
        Row: {
          id: string
          requester_id: string
          start_date: string
          end_date: string
          days: number
          status: RequestStatus
          reason: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          requester_id: string
          start_date: string
          end_date: string
          status?: RequestStatus
          reason?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          requester_id?: string
          start_date?: string
          end_date?: string
          status?: RequestStatus
          reason?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      request_actions: {
        Row: {
          id: string
          request_id: string
          actor_id: string
          from_status: RequestStatus | null
          to_status: RequestStatus
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          request_id: string
          actor_id: string
          from_status?: RequestStatus | null
          to_status: RequestStatus
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          request_id?: string
          actor_id?: string
          from_status?: RequestStatus | null
          to_status?: RequestStatus
          comment?: string | null
          created_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      user_role: UserRole
      request_status: RequestStatus
    }
  }
}
