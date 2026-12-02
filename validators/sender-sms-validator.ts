import { validateSync, ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { SmsDto } from '../dtos/notification/sender/sender-sms.dto';

/**
 * Validates a SmsDto object using class-validator decorators.
 *
 * @param data The object to validate as a SmsDto.
 * @returns An array of validation errors, empty if validation succeeds.
 */
export function validateSmsDto(data: object): ValidationError[] {
  const dto = plainToInstance(SmsDto, data);
  const errors = validateSync(dto);

  return errors;
}
