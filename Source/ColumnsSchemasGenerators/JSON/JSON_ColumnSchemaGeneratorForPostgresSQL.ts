import JSON_ColumnSchemaGenerator from "./JSON_ColumnSchemaGenerator";
import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";


export default class JSON_ColumnSchemaGeneratorForPostgresSQL extends JSON_ColumnSchemaGenerator {

  public generate(JSON_PropertySpecification: PrismaSchemaGenerator.PropertySpecification.JSON): string {
    return super.fromTemplate(JSON_PropertySpecification);
  }

  protected override getNativeDatabaseTypeAttribute(): string {
    return "@db.JsonB";
  }

}
