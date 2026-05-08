import { httpClient } from './httpClient';
import { HttpService } from './HttpService';

export class PatientService extends HttpService {
  constructor() {
    super(httpClient);
  }

  async getAllPatients() {
    return this.get('');
  }
}

export const patientService = new PatientService();
