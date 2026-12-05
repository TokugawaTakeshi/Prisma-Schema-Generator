import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";
import { insertSubstringIf, isNotUndefined } from "@yamato-daiwa/es-extensions";


export default abstract class FloatColumnSchemaGenerator {

  public abstract generate(floatPropertySpecification: PrismaSchemaGenerator.PropertySpecification.Float): string;


  protected abstract getNativeDatabaseTypeAttribute(
    floatPropertySpecification: PrismaSchemaGenerator.PropertySpecification.Float
  ): string;

  protected abstract getFieldScalarType(floatPropertySpecification: PrismaSchemaGenerator.PropertySpecification.Float): string;


  protected fromTemplate(
    {
      propertyName,
      columnName = propertyName,
      isNullable,
      isPrimaryKey,
      defaultValue,
      ...floatPropertySpecification
    }: PrismaSchemaGenerator.PropertySpecification.Float
  ): string {
    return [

      propertyName,

      this.getFieldScalarType({
        propertyName,
        columnName,
        isNullable,
        isPrimaryKey,
        defaultValue,
        ...floatPropertySpecification
      }) + insertSubstringIf("?", isNullable),

      this.getNativeDatabaseTypeAttribute({
        propertyName,
        columnName,
        isNullable,
        isPrimaryKey,
        defaultValue,
        ...floatPropertySpecification
      }),

      ...isPrimaryKey === true ? [ "@id" ] : [],

      ...propertyName === columnName ? [] : [ `@map("${ columnName }")` ],

      ...isNotUndefined(defaultValue) ? [ `@default(${ defaultValue })` ] : []

    ].join(" ");
  }

}
