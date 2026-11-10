# validateEmailDto

**Description:** Validates a EmailDto object using class-validator decorators.

**Source:** `validators/sender-email-validator.ts`

**Language:** typescript

## Code

```typescript
import { validateSync, ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { EmailDto } from '../dtos/notification/sender/sender-email.dto';
import { STRICT_VALIDATION_OPTIONS } from './validation-options';

/**
 * Validates a EmailDto object using class-validator decorators.
 *
 * @param data The object to validate as a EmailDto.
 * @returns An array of validation errors, empty if validation succeeds.
 */
export function validateEmailDto(data: object): ValidationError[] {
  const dto = plainToInstance(EmailDto, data);
  const errors = validateSync(dto, STRICT_VALIDATION_OPTIONS);

  return errors;
}
```
