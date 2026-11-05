import { IToolCalculationService } from '@/core/contracts/IToolCalculationService';
import { CtsInput, CtsResult } from '../domain/types';

export interface ICtsService extends IToolCalculationService<CtsInput, CtsResult> {}
