import { ICtsService } from '../ports/ICtsService';
import { CtsInput, CtsResult } from '../domain/types';
import { calculateCts, validateCtsInput } from '../domain/math';

export class LocalCtsAdapter implements ICtsService {
  calculate(input: CtsInput): CtsResult {
    return calculateCts(input);
  }

  validate(input: CtsInput): Record<string, string> | null {
    return validateCtsInput(input);
  }
}

export const ctsService: ICtsService = new LocalCtsAdapter();
