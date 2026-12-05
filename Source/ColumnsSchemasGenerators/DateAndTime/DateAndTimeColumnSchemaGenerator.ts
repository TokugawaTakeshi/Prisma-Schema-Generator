import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";
import { insertSubstringIf, isNonEmptyString } from "@yamato-daiwa/es-extensions";


export default abstract class DateAndTimeColumnSchemaGenerator {

  public abstract generate(dateTimePropertySpecification: PrismaSchemaGenerator.PropertySpecification.DateAndTime): string;


  protected abstract getNativeDatabaseTypeAttribute(
    compoundParameter: Pick<PrismaSchemaGenerator.PropertySpecification.DateAndTime, "precision" | "withTimezone">
  ): string;


  protected fromTemplate(
    {
      propertyName,
      columnName = propertyName,
      isNullable,
      precision,
      withTimezone,
      isAutomaticallyUpdatedUpdateAtColumn,
      defaultValue
    }: PrismaSchemaGenerator.PropertySpecification.DateAndTime
  ): string {
    return [

      `${ propertyName } DateTime${ insertSubstringIf("?", isNullable) }`,

      this.getNativeDatabaseTypeAttribute({ precision, withTimezone }),

      ...propertyName === columnName ? [] : [ `@map("${ columnName }")` ],

      ...isAutomaticallyUpdatedUpdateAtColumn === true ? [ "@updatedAt" ] : [],

      ...isNonEmptyString(defaultValue) ? [ `@default(${ defaultValue })` ] : []

    ].join(" ");
  }

}
