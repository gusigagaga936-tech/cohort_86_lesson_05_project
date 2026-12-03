import {
    ValidationArguments,
    ValidatorConstraint,
    ValidatorConstraintInterface
} from 'class-validator';

import { PoliciesSaveDto } from '../dto/requests/policies.save-dto.js';

@ValidatorConstraint({
    name: "isValidDates",
})
export class DatesValidation implements ValidatorConstraintInterface {
    validate(issuedAt: Date, args: ValidationArguments): boolean { // issued  дата выдачи или начала действия страховки
        const dto: PoliciesSaveDto = args.object as PoliciesSaveDto;
        
        if (!issuedAt || issuedAt.getTime() > Date.now()) {
            return false;
        }

        const expiresAt: Date = dto.expiresAt; // дата окончания действия страховки.

        if (!expiresAt || expiresAt.getFullYear() - new Date().getFullYear() > 5) { 
            return false
        }
    
    return expiresAt.getTime() > issuedAt.getTime();
    }
}