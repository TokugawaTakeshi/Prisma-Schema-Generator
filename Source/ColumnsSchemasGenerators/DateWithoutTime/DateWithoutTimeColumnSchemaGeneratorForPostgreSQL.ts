import DateWithoutTimeColumnSchemaGenerator from "./DateWithoutTimeColumnSchemaGenerator";
import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";


export default class DateWithoutTimeColumnSchemaGeneratorForPostgreSQL extends DateWithoutTimeColumnSchemaGenerator {

  public generate(dateWithoutTimePropertySpecification: PrismaSchemaGenerator.PropertySpecification.DateWithoutTime): string {
    return super.fromTemplate(dateWithoutTimePropertySpecification);
  }


  protected override getNativeDatabaseTypeAttribute(): string {
    return "@db.Date";
  }

}
