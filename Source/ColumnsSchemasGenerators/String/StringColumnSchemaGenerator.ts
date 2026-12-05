import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";
import { insertSubstringIf, isNotUndefined } from "@yamato-daiwa/es-extensions";


export default abstract class StringColumnSchemaGenerator {

  public abstract generate(stringPropertySpecification: PrismaSchemaGenerator.PropertySpecification.String): string;


  protected abstract getNativeDatabaseTypeAttribute(
    stringPropertySpecification: PrismaSchemaGenerator.PropertySpecification.String
  ): string;


  protected fromTemplate(
    {
      propertyName,
      columnName = propertyName,
      isNullable,
      isPrimaryKey,
      mustBeUnique,
      defaultValue,
      ...stringPropertySpecification
    }: PrismaSchemaGenerator.PropertySpecification.String
  ): string {
    return [

      `${ propertyName } String${ insertSubstringIf("?", isNullable) }`,

      ...isPrimaryKey === true ? [ "@id" ] : [],

      ...mustBeUnique === true ? [ "@unique" ] : [],

      this.getNativeDatabaseTypeAttribute({
        propertyName,
        columnName,
        isNullable,
        isPrimaryKey,
        mustBeUnique,
        defaultValue,
        ...stringPropertySpecification
      }),

      ...propertyName === columnName ? [] : [ `@map("${ columnName }")` ],

      ...isNotUndefined(defaultValue) ? [ ` @default(${ defaultValue })` ] : []

    ].join(" ");
  }

}
