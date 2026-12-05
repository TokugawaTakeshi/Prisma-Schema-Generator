import StringColumnSchemaGenerator from "./StringColumnSchemaGenerator";
import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";
import {
  Logger,
  InvalidExternalDataError,
  isUndefined,
  isNotUndefined
} from "@yamato-daiwa/es-extensions";


export default class StringColumnSchemaGeneratorForMySQL extends StringColumnSchemaGenerator {

  private static readonly TINY_TEXT_MAXIMAL_LENGTH: number = 255;
  private static readonly TEXT_MAXIMAL_LENGTH: number = 65_535;
  private static readonly MEDIUM_TEXT_MAXIMAL_LENGTH: number = 16_777_215;
  private static readonly LONG_TEXT_MAXIMAL_LENGTH: number = 4_294_967_295;


  public override generate(stringPropertySpecification: PrismaSchemaGenerator.PropertySpecification.String): string {
    return super.fromTemplate(stringPropertySpecification);
  }


  protected override getNativeDatabaseTypeAttribute(
    stringPropertySpecification: PrismaSchemaGenerator.PropertySpecification.String
  ): string {

    if (
      stringPropertySpecification.isPrimaryKey === true ||
      stringPropertySpecification.mustBeUnique === true
    ) {

      const maximalCharactersCount: number | undefined =
          stringPropertySpecification.maximalCharactersCount ?? stringPropertySpecification.fixedCharactersCount;

      if (isUndefined(maximalCharactersCount)) {
        Logger.throwErrorWithFormattedMessage({
          errorInstance: new InvalidExternalDataError({
            mentionToExpectedData: `"${ stringPropertySpecification.propertyName }" String Column Definition`,
            customMessage: "If target string is a primary key, either maximal or fixed characters count must be specified."
          }),
          title: InvalidExternalDataError.localization.defaultTitle,
          occurrenceLocation: "StringColumnSchemaGeneratorForMySQL.getNativeDatabaseTypeAttribute(stringPropertySpecification)"
        });
      }


      return `@db.VarChar(${ maximalCharactersCount })`;

    }


    if (isNotUndefined(stringPropertySpecification.maximalCharactersCount)) {

      if (stringPropertySpecification.maximalCharactersCount <= StringColumnSchemaGeneratorForMySQL.TINY_TEXT_MAXIMAL_LENGTH) {
        return "@db.TinyText";
      }


      if (stringPropertySpecification.maximalCharactersCount <= StringColumnSchemaGeneratorForMySQL.TEXT_MAXIMAL_LENGTH) {
        return "@db.Text";
      }


      if (stringPropertySpecification.maximalCharactersCount <= StringColumnSchemaGeneratorForMySQL.MEDIUM_TEXT_MAXIMAL_LENGTH) {
        return "@db.MediumText";
      }

      if (stringPropertySpecification.maximalCharactersCount <= StringColumnSchemaGeneratorForMySQL.LONG_TEXT_MAXIMAL_LENGTH) {
        return "@db.LongText";
      }


      return `@db.VarChar(${ stringPropertySpecification.maximalCharactersCount })`;

    }


    if (isNotUndefined(stringPropertySpecification.fixedCharactersCount)) {
      return `@db.Char(${ stringPropertySpecification.fixedCharactersCount })`;
    }


    return "@db.Text";

  }

}
