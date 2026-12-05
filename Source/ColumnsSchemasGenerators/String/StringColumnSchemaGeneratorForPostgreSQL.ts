import StringColumnSchemaGenerator from "./StringColumnSchemaGenerator";
import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";
import {
  Logger,
  InvalidExternalDataError,
  isUndefined,
  isNotUndefined
} from "@yamato-daiwa/es-extensions";


export default class StringColumnSchemaGeneratorForPostgreSQL extends StringColumnSchemaGenerator {

  public override generate(stringPropertySpecification: PrismaSchemaGenerator.PropertySpecification.String): string {
    return super.fromTemplate(stringPropertySpecification);
  }

  protected override getNativeDatabaseTypeAttribute(
    stringPropertySpecification: PrismaSchemaGenerator.PropertySpecification.String
  ): string {

    if (stringPropertySpecification.isPrimaryKey === true) {

      const maximalCharactersCount: number | undefined =
          stringPropertySpecification.maximalCharactersCount ?? stringPropertySpecification.fixedCharactersCount;

      if (isUndefined(maximalCharactersCount)) {
        Logger.throwErrorWithFormattedMessage({
          errorInstance: new InvalidExternalDataError({
            mentionToExpectedData: `"${ stringPropertySpecification.propertyName }" String Column Definition`,
            customMessage: "If target string is a primary key, either maximal or fixed characters count must be specified."
          }),
          title: InvalidExternalDataError.localization.defaultTitle,
          occurrenceLocation: "StringColumnSchemaGeneratorForPostgreSQL.getNativeDatabaseTypeAttribute(stringPropertySpecification)"
        });
      }


      return `@db.VarChar(${ maximalCharactersCount })`;

    }


    if (isNotUndefined(stringPropertySpecification.maximalCharactersCount)) {
      return `@db.VarChar(${ stringPropertySpecification.maximalCharactersCount })`;
    }


    if (isNotUndefined(stringPropertySpecification.fixedCharactersCount)) {
      return `@db.Char(${ stringPropertySpecification.fixedCharactersCount })`;
    }


    return "@db.Text";

  }

}
