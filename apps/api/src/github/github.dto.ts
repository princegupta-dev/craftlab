import { IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class ConnectRepositoryDto {
  @IsString() @IsNotEmpty() @MaxLength(200) @Matches(/^[^/\s]+\/[^/\s]+$/) fullName!: string;
  @IsOptional() @IsString() @MaxLength(100) defaultBranch?: string;
}

export class CreateSubmissionDto {
  @IsString() @IsNotEmpty() repositoryId!: string;
  @IsString() @IsNotEmpty() challengeSlug!: string;
  @IsString() @Matches(/^[0-9a-f]{40,64}$/i) commitSha!: string;
}
