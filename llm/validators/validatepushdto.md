# validatePushDto

**Description:** Validates a PushDto object using class-validator decorators.

**Source:** `validators/sender-push-validator.ts`

**Language:** typescript

## Code

```typescript
import { validateSync, ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { PushDto } from '../dtos/notification/sender/sender-push.dto';
import { STRICT_VALIDATION_OPTIONS } from './validation-options';

/**
 * Validates a PushDto object using class-validator decorators.
 *
 * @param data The object to validate as a PushDto.
 * @returns An array of validation errors, empty if validation succeeds.
 */
export function validatePushDto(data: object): ValidationError[] {
  const dto = plainToInstance(PushDto, data);
  const errors = validateSync(dto, STRICT_VALIDATION_OPTIONS);

  return errors;
}
```
