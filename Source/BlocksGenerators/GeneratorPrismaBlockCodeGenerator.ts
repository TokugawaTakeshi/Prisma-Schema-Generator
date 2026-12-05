import PrismaSchemaGenerator from "../PrismaSchemaGenerator";
import {
  Logger,
  isNumber,
  isString,
  isNonEmptyString,
  isBoolean,
  isNotUndefined,
  isArrayOfCertainTypeElements
} from "@yamato-daiwa/es-extensions";


export default abstract class GeneratorPrismaBlockCodeGenerator<SpecificOptions extends object> {

  protected nonStandardOptionValueRepresenterInPrismaSchema?: (key: string, value: unknown) => string;

  protected specificOptions: SpecificOptions;


  public static generateCodeLines(
    prismaConfiguration: PrismaSchemaGenerator.Configuration.Prisma
  ): Array<string> {

    return prismaConfiguration.API_Type === PrismaSchemaGenerator.Configuration.Prisma.API_Types.counterintuitiveNative ?

        prismaConfiguration.
            generators.
            flatMap(
              (generator: PrismaSchemaGenerator.Configuration.Prisma.CounterintuitiveNativeAPI.Generator): Array<string> =>
                  GeneratorPrismaBlockCodeGenerator.generateForCounterintuitiveNativeAPI(generator)
            ) :

        prismaConfiguration.
            assetsGenerators.
            flatMap(
              (assetsGenerator: PrismaSchemaGenerator.Configuration.Prisma.ObviousAPI.AssetsGenerator): Array<string> =>
                  GeneratorPrismaBlockCodeGenerator.generateForObviousAPI(assetsGenerator)
            );

  }


  protected constructor(specificOptions: SpecificOptions) {
    this.specificOptions = specificOptions;
  }


  public generateKeyValueLinesForCustomGenerator(): Array<string> {
    return Object.entries(this.specificOptions).map(
      /* eslint-disable-next-line array-callback-return -- This rule does not respect the throwing of error by some function. */
      ([ key, value ]: Readonly<[ string, unknown ]>): string => {

        if (isString(value)) {
          return `${ key } = "${ value }"`;
        }


        if (isNumber(value, { mustConsiderNaN_AsNumber: false })) {
          return `${ key } = ${ value }`;
        }


        if (isBoolean(value)) {
          return `${ key } = ${ value }`;
        }


        if (isArrayOfCertainTypeElements(value, isString)) {
          return `  ${ key } = [ ${ value.map((element: string): string => `"${ element }"`).join(", ") }`;
        }


        if (isNotUndefined(this.nonStandardOptionValueRepresenterInPrismaSchema)) {
          return `  ${ key } = ${ this.nonStandardOptionValueRepresenterInPrismaSchema(key, value) }`;
        }


        Logger.throwErrorWithFormattedMessage({
          errorType: "ConditionallyRequiredImplementationMissingError",
          title: "Conditionally Required Implementation Missing",
          description:
              `The property with key "${ key }" none of string, number or array of strings. ` +
              "Implement `nonStandardOptionValueRepresenterInPrismaSchema`, the function-type field with how to " +
                `represent "${ key }"'s value in schema.prisma file, herewith "${ key } = " part must be omitted.`,
          occurrenceLocation: "GeneratorPrismaBlockCodeGenerator.generateKeyValueLinesForCustomGenerator()"
        });

      }
    );
  }


  /* ━━━ Counterintuitive Native API ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  private static generateForCounterintuitiveNativeAPI(
    generator: PrismaSchemaGenerator.Configuration.Prisma.CounterintuitiveNativeAPI.Generator
  ): Array<string> {

    switch (generator.provider) {

      case PrismaSchemaGenerator.StandardAssetsGenerators.prismaClient:

        return GeneratorPrismaBlockCodeGenerator.
            generateCodeLinesForPrismaClientProviderAndCounterintuitiveNativeAPI(generator);


      case PrismaSchemaGenerator.StandardAssetsGenerators.prismaClientJS:

        return GeneratorPrismaBlockCodeGenerator.
            generateCodeLinesForPrismaClientJS_ProviderAndCounterintuitiveNativeAPI(generator);


      default:

        return GeneratorPrismaBlockCodeGenerator.generateCodeLinesForCustomProvider(generator);

    }

  }


  private static generateCodeLinesForPrismaClientProviderAndCounterintuitiveNativeAPI(
    {
      name,
      provider,
      output,
      previewFeatures = [],
      runtime,
      moduleFormat,
      generatedFileExtension,
      importFileExtension,
      compilerBuild
    }:
        PrismaSchemaGenerator.Configuration.Prisma.CounterintuitiveNativeAPI.Generator.PrismaClient
  ): Array<string> {
    return [

      `generator ${ name ?? "client" } {`,

      `  provider = "${ provider }"`,

      `  output = "${ output }"`,

      ...previewFeatures.length > 0 ?
          [ `  schemas = [ ${ previewFeatures.map((previewFeature: string): string => `"${ previewFeature }"`).join(", ") }` ] :
          [],

      ...isNonEmptyString(runtime) ?
          [ `  runtime = "${ runtime }"` ] :
          [],

      ...isNotUndefined(moduleFormat) ?
          [ `  moduleFormat = "${ moduleFormat }"` ] :
          [],

      ...isNotUndefined(generatedFileExtension) ?
          [ `  generatedFileExtension = "${ generatedFileExtension }"` ] :
          [],

      ...isNotUndefined(importFileExtension) ?
          [ `  importFileExtension = "${ importFileExtension }"` ] :
          [],

      ...isNotUndefined(compilerBuild) ?
          [ `  importFileExtension = "${ compilerBuild }"` ] :
          [],

      "}"

    ];
  }

  private static generateCodeLinesForPrismaClientJS_ProviderAndCounterintuitiveNativeAPI(
    {
      name,
      provider,
      output,
      previewFeatures = [],
      engineType,
      binaryTargets = [],
      moduleFormat
    }: PrismaSchemaGenerator.Configuration.Prisma.CounterintuitiveNativeAPI.Generator.PrismaClientJS
  ): Array<string> {
    return [

      `generator ${ name ?? "client" } {`,

      `  provider = "${ provider }"`,

      ...isNonEmptyString(output) ?
          [ `  output = "${ output }"` ] :
          [],

      ...previewFeatures.length > 0 ?
          [ `  schemas = [ ${ previewFeatures.map((previewFeature: string): string => `"${ previewFeature }"`).join(", ") }` ] :
          [],

      ...isNotUndefined(engineType) ?
          [ `  engineType = "${ engineType }"` ] :
          [],

      ...binaryTargets.length > 0 ?
          [
            `  binaryTargets = [ ${ binaryTargets.map((binaryTarget: string): string => `"${ binaryTarget }"`).join(", ") }`
          ] :
          [],

      ...isNotUndefined(moduleFormat) ?
          [ `  moduleFormat = "${ moduleFormat }"` ] :
          [],

      "}"

    ];
  }


  /* ┅┅┅ Obvious API ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  private static generateForObviousAPI(
    assetsGenerator: PrismaSchemaGenerator.Configuration.Prisma.ObviousAPI.AssetsGenerator
  ): Array<string> {

    switch (assetsGenerator.provider) {

      case PrismaSchemaGenerator.StandardAssetsGenerators.prismaClient:

        return GeneratorPrismaBlockCodeGenerator.
            generateCodeLinesForPrismaClientProviderAndObviousAPI(assetsGenerator);

      case PrismaSchemaGenerator.StandardAssetsGenerators.prismaClientJS:

        return GeneratorPrismaBlockCodeGenerator.
            generateCodeLinesForPrismaClientJS_ProviderAndObviousAPI(assetsGenerator);


      default:

        return GeneratorPrismaBlockCodeGenerator.generateCodeLinesForCustomProvider(assetsGenerator);

    }

  }

  private static generateCodeLinesForPrismaClientProviderAndObviousAPI(
    {
      name,
      provider,
      assetsDirectoryOutputPathRelativeToPrismaSchemaFile,
      previewFeatures = [],
      targetRuntime,
      moduleFormat,
      nameExtensionForGenerateTypeScriptFiles,
      filesNamesExtensionsInImportStatements,
      generatingApproach
    }:
        PrismaSchemaGenerator.Configuration.Prisma.ObviousAPI.AssetsGenerator.PrismaClient
  ): Array<string> {
    return [

      `generator ${ name ?? "client" } {`,

      `  provider = "${ provider }"`,

      `  output = "${ assetsDirectoryOutputPathRelativeToPrismaSchemaFile }"`,

      ...previewFeatures.length > 0 ?
          [ `  schemas = [ ${ previewFeatures.map((previewFeature: string): string => `"${ previewFeature }"`).join(", ") }` ] :
          [],

      ...isNonEmptyString(targetRuntime) ?
          [ `  runtime = "${ targetRuntime }"` ] :
          [],

      ...isNotUndefined(moduleFormat) ?
          [ `  moduleFormat = "${ moduleFormat }"` ] :
          [],

      ...isNotUndefined(nameExtensionForGenerateTypeScriptFiles) ?
          [ `  generatedFileExtension = "${ nameExtensionForGenerateTypeScriptFiles }"` ] :
          [],

      ...isNotUndefined(filesNamesExtensionsInImportStatements) ?
          [ `  importFileExtension = "${ filesNamesExtensionsInImportStatements }"` ] :
          [],

      ...isNotUndefined(generatingApproach) ?
          [ `  importFileExtension = "${ generatingApproach }"` ] :
          [],

      "}"

    ];
  }

  private static generateCodeLinesForPrismaClientJS_ProviderAndObviousAPI(
    {
      name,
      provider,
      assetsDirectoryOutputPathRelativeToPrismaSchemaFile,
      previewFeatures = [],
      queryEngineType,
      binaryTargets = [],
      moduleFormat
    }:
        PrismaSchemaGenerator.Configuration.Prisma.ObviousAPI.AssetsGenerator.PrismaClientJS
  ): Array<string> {
    return [

      `generator ${ name ?? "client" } {`,

      `  provider = "${ provider }"`,

      ...isNonEmptyString(assetsDirectoryOutputPathRelativeToPrismaSchemaFile) ?
          [ `  output = "${ assetsDirectoryOutputPathRelativeToPrismaSchemaFile }"` ] :
          [],

      ...previewFeatures.length > 0 ?
          [ `  schemas = [ ${ previewFeatures.map((previewFeature: string): string => `"${ previewFeature }"`).join(", ") }` ] :
          [],

      ...isNotUndefined(queryEngineType) ?
          [ `  engineType = "${ queryEngineType }"` ] :
          [],

      ...binaryTargets.length > 0 ?
          [
            `  binaryTargets = [ ${ binaryTargets.map((binaryTarget: string): string => `"${ binaryTarget }"`).join(", ") }`
          ] :
          [],

      ...isNotUndefined(moduleFormat) ?
          [ `  moduleFormat = "${ moduleFormat }"` ] :
          [],

      "}"

    ];
  }


  /* ━━━ Custom provider ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  private static generateCodeLinesForCustomProvider(
    {
      name,
      provider,
      codeGenerator
    }:
        PrismaSchemaGenerator.Configuration.Prisma.CounterintuitiveNativeAPI.Generator.Custom
  ): Array<string> {

    return [

      `generator ${ name ?? "client" } {`,

      `  provider = "${ provider }"`,

      ...codeGenerator.generateKeyValueLinesForCustomGenerator(),

      "}"

    ];
  }

}
