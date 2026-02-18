import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutomovilServices, Automovil } from '../services/automovil.services';

@Component({
  selector: 'app-automovil',
  standalone: true,
  imports: [FormsModule],
  templateUrl: '../automovil.html',
  styleUrl: '../automovil.css',
})
export class AutomovilComponent implements OnInit {

  automovil: Automovil = new Automovil('', '', 0, '', '', 0, 0);
  automoviles: any[] = []; // aquí guardamos la lista con IDs
  editId: string | null = null;

  constructor(private automovilService: AutomovilServices) {}

  ngOnInit(): void {
    this.cargarAutomoviles();
  }

  async registrarAutomovil() {
    try {
      await this.automovilService.registrarAutomovil(this.automovil);
      alert('✅ Automóvil guardado');
      this.limpiarFormulario();
      this.cargarAutomoviles();
    } catch (error) {
      console.error(error);
      alert('❌ Error al guardar');
    }
  }

  cargarAutomoviles = async () => {
    try {
      const snapshot = await this.automovilService.obtenerAutomoviles();
      this.automoviles = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as any),
      }));
    } catch (error) {
      console.error(error);
    }
  };

  seleccionarParaEditar(auto: any) {
    this.editId = auto.id;
    this.automovil = new Automovil(
      auto.marca,
      auto.modelo,
      auto.anio,
      auto.color,
      auto.descripcion,
      auto.precio,
      auto.kilometraje
    );
  }

  async guardarEdicion() {
    if (!this.editId) return;

    try {
      await this.automovilService.editarAutomovil(this.editId, this.automovil);
      alert('✅ Automóvil actualizado');
      this.editId = null;
      this.limpiarFormulario();
      this.cargarAutomoviles();
    } catch (error) {
      console.error(error);
      alert('❌ Error al editar');
    }
  }

  async eliminarAutomovil(id: string) {
    const ok = confirm('¿Seguro que deseas eliminar este automóvil?');
    if (!ok) return;

    try {
      await this.automovilService.eliminarAutomovil(id);
      alert('✅ Automóvil eliminado');
      this.cargarAutomoviles();
    } catch (error) {
      console.error(error);
      alert('❌ Error al eliminar');
    }
  }

  limpiarFormulario() {
    this.automovil = new Automovil('', '', 0, '', '', 0, 0);
  }

  cancelarEdicion() {
    this.editId = null;
    this.limpiarFormulario();
  }
}
