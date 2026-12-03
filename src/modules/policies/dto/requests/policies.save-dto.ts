import { Validate, Length, Matches, Min } from 'class-validator';

import { CoverageValidation, } from '../../validation/coverage.validation.js';
import { INSURANCE_TYPES } from "../../enums/insurance.enum.js";
import { DatesValidation } from '../../validation/dates.validation.js';
import { Type } from 'class-transformer';

// Создание страховки в DB
export class PoliciesSaveDto {
    type: INSURANCE_TYPES;
    @Min(1)
    holderId: number;
    @Min(1)
    agentId: number;
    @Validate(CoverageValidation, {
    message:
      'Coverage should be equal or greater than 1000 for Liability insurance and equal or greater than 1500 for Casco insurance',
    })
    coverage: number;
    @Validate(DatesValidation, {
    message:
      'Issued date should not be later than the current date. Max isurance period is 5 years. Expiration date should not be earler then issue date',
    })
    @Type((): DateConstructor => Date)
    issuedAt: Date;
    @Type((): DateConstructor => Date)
    expiresAt: Date;

}