import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";
import { insertSubstringIf, isNotUndefined } from "@yamato-daiwa/es-extensions";


export default abstract class IntegerColumnSchemaGenerator {

  public abstract generate(integerPropertySpecification: PrismaSchemaGenerator.PropertySpecification.Integer): string;


  protected abstract getNativeDatabaseTypeAttribute(
    integerPropertySpecification: PrismaSchemaGenerator.PropertySpecification.Integer
  ): string;

  protected abstract getFieldScalarType(integerPropertySpecification: PrismaSchemaGenerator.PropertySpecification.Integer): string;


  protected fromTemplate(
    {
      propertyName,
      columnName = propertyName,
      isNullable,
      isPrimaryKey,
      defaultValue,
      ...integerPropertySpecification
    }: PrismaSchemaGenerator.PropertySpecification.Integer
  ): string {
    return [

      propertyName,

      this.getFieldScalarType({
        propertyName,
        columnName,
        isNullable,
        isPrimaryKey,
        defaultValue,
        ...integerPropertySpecification
      }) + insertSubstringIf("?", isNullable),

      this.getNativeDatabaseTypeAttribute({
        propertyName,
        columnName,
        isNullable,
        isPrimaryKey,
        defaultValue,
        ...integerPropertySpecification
      }),

      ...isPrimaryKey === true ? [ "@id" ] : [],

      ...propertyName === columnName ? [] : [ `@map("${ columnName }")` ],

      ...isNotUndefined(defaultValue) ? [ `@default(${ defaultValue })` ] : []

    ].join(" ");
  }

}
