import PrismaSchemaGenerator from "../PrismaSchemaGenerator";
import {
  isNonEmptyString,
  isNotUndefined
} from "@yamato-daiwa/es-extensions";


export default abstract class GeneratorPrismaBlockCodeGenerator {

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
        queryEngineType,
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

        return [];

    }

  }

  private static generateCodeLinesForPrismaClientProviderAndObviousAPI(
    {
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

    private static generateCodeLinesForCustomProvider(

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

}
