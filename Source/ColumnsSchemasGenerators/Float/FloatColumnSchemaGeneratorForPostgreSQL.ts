import FloatColumnSchemaGenerator from "./FloatColumnSchemaGenerator";
import type PrismaSchemaGenerator from "../../PrismaSchemaGenerator";
import { FloatingPointDataTypes } from "fundamental-constants";
import { InvalidExternalDataError, isUndefined, Logger } from "@yamato-daiwa/es-extensions";


export default class FloatColumnSchemaGeneratorForPostgreSQL extends FloatColumnSchemaGenerator {

  private static readonly MAXIMAL_VALUE_OF_REAL: number = 1e+37;


  public generate(floatPropertySpecification: PrismaSchemaGenerator.PropertySpecification.Float): string {
    return super.fromTemplate(floatPropertySpecification);
  }

  protected override getFieldScalarType(): string {
    return "Float";
  }

  protected override getNativeDatabaseTypeAttribute(
    {
      type,
      propertyName: columnName,
      ...floatPropertySpecification
    }: PrismaSchemaGenerator.PropertySpecification.Float
  ): string {

    if (type === FloatingPointDataTypes.fourBytes) {
      return "@db.Real";
    }


    if (type === FloatingPointDataTypes.eightBytes) {
      return "@db.DoublePrecision";
    }


    if (type === FloatingPointDataTypes.sixteenBytes) {
      return "@db.DoublePrecision";
    }


    if (!("maximalValue" in floatPropertySpecification) || isUndefined(floatPropertySpecification.maximalValue)) {
      Logger.throwErrorWithFormattedMessage({
        errorInstance: new InvalidExternalDataError({
          mentionToExpectedData: `"${ columnName }" Float Column Definition`,
          customMessage:
              "If column type has been specified as `Float`, the `maximalValue` must be specified at once to make " +
                "possible the computing of the correct native type."
        }),
        title: InvalidExternalDataError.localization.defaultTitle,
        occurrenceLocation: "FloatColumnSchemaGeneratorForPostgreSQL.getNativeDatabaseTypeAttribute(floatPropertySpecification)"
      });
    }


    const maximalValue: number = floatPropertySpecification.maximalValue;

    if (maximalValue <= FloatColumnSchemaGeneratorForPostgreSQL.MAXIMAL_VALUE_OF_REAL) {
      return "@db.Real";
    }


    return "@db.DoublePrecision";

  }

}
