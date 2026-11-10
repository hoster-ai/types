# validateSmsDto

**Description:** Validates a SmsDto object using class-validator decorators.

**Source:** `validators/sender-sms-validator.ts`

**Language:** typescript

## Code

```typescript
import { validateSync, ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { SmsDto } from '../dtos/notification/sender/sender-sms.dto';
import { STRICT_VALIDATION_OPTIONS } from './validation-options';

/**
 * Validates a SmsDto object using class-validator decorators.
 *
 * @param data The object to validate as a SmsDto.
 * @returns An array of validation errors, empty if validation succeeds.
 */
export function validateSmsDto(data: object): ValidationError[] {
  const dto = plainToInstance(SmsDto, data);
  const errors = validateSync(dto, STRICT_VALIDATION_OPTIONS);

  return errors;
}
```
