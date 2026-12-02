import 'reflect-metadata';
import 'reflect-metadata';
import { validateEmailDto } from './sender-email-validator';

describe('EmailDto Validator', () => {
  it('should return no errors for valid DTO', () => {
    const validDto = {
      fullName: 'Test Sender',
      subject: 'Test Subject',
      message: 'Test Message',
    };

    const errors = validateEmailDto(validDto);
    expect(errors).toHaveLength(0);
  });

  it('should return error for missing fields', () => {
    const invalidDto = {
      // Missing all fields
    };

    const errors = validateEmailDto(invalidDto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.some((e) => e.property === 'fullName')).toBe(true);
    expect(errors.some((e) => e.property === 'subject')).toBe(true);
    expect(errors.some((e) => e.property === 'message')).toBe(true);
  });

  it('should return error for message length too long', () => {
    const invalidDto = {
      fullName: 'Test Sender',
      subject: 'Test Subject',
      message: 'a'.repeat(50001),
    };

    const errors = validateEmailDto(invalidDto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.some((e) => e.property === 'message')).toBe(true);
  });

  it('should return no errors for valid DTO with attachments', () => {
    const validDto = {
      fullName: 'Test Sender',
      subject: 'Test Subject',
      message: 'Test Message',
      attachments: [
        {
          filename: 'test.txt',
          content: 'dGVzdA==', // "test" in base64
        },
      ],
    };

    const errors = validateEmailDto(validDto);
    expect(errors).toHaveLength(0);
  });

  it('should return error for invalid attachments', () => {
    const invalidDto = {
      fullName: 'Test Sender',
      subject: 'Test Subject',
      message: 'Test Message',
      attachments: 'not-an-array',
    };

    const errors = validateEmailDto(invalidDto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.some((e) => e.property === 'attachments')).toBe(true);
  });
});
