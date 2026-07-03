import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Pokemon, PokemonSchema } from './schemas/pokemon.schema';
import { Trainer, TrainerSchema } from './schemas/trainer.schema';
import { PokemonController } from './pokemon.controller';
import { PokemonService } from './pokemon.service';

@Module({
  imports: [
    
    MongooseModule.forFeature([
      { 
        name: Pokemon.name, 
        schema: PokemonSchema 
      },
      { 
        name: Trainer.name, 
        schema: TrainerSchema
       },
    ]),
  ],
  controllers: [PokemonController],
  providers: [PokemonService],
})
export class PokemonModule {}