import { useQuery } from '@tanstack/react-query';
import { patientService } from '../services/PatientService';

export const usePatients = () => {
  return useQuery({
    queryKey: ['patients'],
    queryFn: () => patientService.getAllPatients(),
  });
};
