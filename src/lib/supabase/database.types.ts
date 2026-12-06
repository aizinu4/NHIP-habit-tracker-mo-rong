// Kiểu dữ liệu của database, viết tay theo supabase/migrations/20261207000000_mvp_core.sql.
// Khi đã có dự án Supabase, tạo lại tự động bằng lệnh trong README (mục "Tạo lại kiểu dữ liệu").

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AreaColorKey = "mint" | "sky" | "butter" | "lavender" | "peach";
export type HabitPeriod = "day" | "week" | "month";
export type HabitMeasure = "check" | "count" | "duration" | "avoid";
export type HabitTimeOfDay = "morning" | "afternoon" | "evening" | "anytime";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          timezone: string;
          week_start: number;
          locale: string;
          theme: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name?: string;
          timezone?: string;
          week_start?: number;
          locale?: string;
          theme?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          timezone?: string;
          week_start?: number;
          locale?: string;
          theme?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      areas: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          color: AreaColorKey;
          icon: string;
          sort_order: number;
          archived_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          name: string;
          color: AreaColorKey;
          icon?: string;
          sort_order?: number;
          archived_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          color?: AreaColorKey;
          icon?: string;
          sort_order?: number;
          archived_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "areas_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      habits: {
        Row: {
          id: string;
          user_id: string;
          area_id: string | null;
          name: string;
          icon: string;
          color: AreaColorKey | null;
          period: HabitPeriod;
          target_per_period: number;
          days_of_week: number[] | null;
          measure: HabitMeasure;
          unit: string | null;
          target_value: number | null;
          time_of_day: HabitTimeOfDay;
          start_date: string;
          end_date: string | null;
          sort_order: number;
          archived_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          area_id?: string | null;
          name: string;
          icon?: string;
          color?: AreaColorKey | null;
          period?: HabitPeriod;
          target_per_period?: number;
          days_of_week?: number[] | null;
          measure?: HabitMeasure;
          unit?: string | null;
          target_value?: number | null;
          time_of_day?: HabitTimeOfDay;
          start_date?: string;
          end_date?: string | null;
          sort_order?: number;
          archived_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          area_id?: string | null;
          name?: string;
          icon?: string;
          color?: AreaColorKey | null;
          period?: HabitPeriod;
          target_per_period?: number;
          days_of_week?: number[] | null;
          measure?: HabitMeasure;
          unit?: string | null;
          target_value?: number | null;
          time_of_day?: HabitTimeOfDay;
          start_date?: string;
          end_date?: string | null;
          sort_order?: number;
          archived_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "habits_area_id_user_id_fkey";
            columns: ["area_id", "user_id"];
            isOneToOne: false;
            referencedRelation: "areas";
            referencedColumns: ["id", "user_id"];
          },
          {
            foreignKeyName: "habits_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      check_ins: {
        Row: {
          id: string;
          user_id: string;
          habit_id: string;
          date: string;
          value: number;
          note: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          habit_id: string;
          date: string;
          value?: number;
          note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          habit_id?: string;
          date?: string;
          value?: number;
          note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "check_ins_habit_id_user_id_fkey";
            columns: ["habit_id", "user_id"];
            isOneToOne: false;
            referencedRelation: "habits";
            referencedColumns: ["id", "user_id"];
          },
        ];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
