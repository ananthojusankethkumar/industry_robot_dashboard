// This represents the "ideal" data structure for the UI components.
// It uses proper data types (number, boolean).
export interface SensorData {
  temperature: number;
  humidity: number;
  gas_alert: boolean;
  obstacle_distance: number;
}

export interface VisionAI {
  alert_image_url: string;
  fire_detected: boolean;
  person_detected: boolean;
}

export type RobotMode = 'patrol' | 'follow' | 'stop';

export interface ControlState {
  robot_mode: RobotMode;
}

export interface RobotState {
  sensor_data: SensorData;
  vision_ai: VisionAI;
  control: ControlState;
}


// This represents the actual data structure in Firestore.
// It's flat and uses strings for some values.
export interface FirestoreRobotState {
  temp?: string;
  humidity?: string;
  smoke?: string;
  diameter?: string;
  command?: 'AUTO' | 'FOLLOW' | 'STOP';
  alertReason?: string;
  isLatched?: string;
  
  // Vision fields might not always be present
  fire_detected?: boolean;
  person_detected?: boolean;
  alert_image_url?: string;
}
