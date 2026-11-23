
import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsIn,
  MaxLength,
} from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'Judul tugas tidak boleh kosong' })
  @MaxLength(100, { message: 'Judul maksimal 100 karakter' })
  title: string;

  @IsString()
  @IsNotEmpty({ message: 'Mata kuliah tidak boleh kosong' })
  subject: string;

  @IsDateString({}, { message: 'Format deadline harus berupa tanggal yang valid' })
  deadline: string;

  @IsIn(['Rendah', 'Sedang', 'Tinggi'], {
    message: 'Prioritas harus Rendah, Sedang, atau Tinggi',
  })
  priority: 'Rendah' | 'Sedang' | 'Tinggi';
}
