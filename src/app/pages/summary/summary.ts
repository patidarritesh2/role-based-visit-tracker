import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { VisitTrackerService } from '../../services/visit-tracker.service';

@Component({
  selector: 'app-summary',
  imports: [DatePipe],
  template: `
    <div class="card wide">
      <h2>Summary</h2>
      <table>
        <tr>
          <th>User</th>
          <th>Visit count</th>
          <th>Visit times</th>
        </tr>
        @for (row of rows; track row.username) {
          <tr>
            <td>{{ row.username }}</td>
            <td>{{ row.count }}</td>
            <td>
              @for (t of row.times; track $index) {
                <div>{{ t | date: 'dd MMM yyyy, hh:mm:ss a' }}</div>
              } @empty {
                No visits yet
              }
            </td>
          </tr>
        }
      </table>
    </div>
  `,
})
export class Summary {
  rows = inject(VisitTrackerService).getSummary();
}
