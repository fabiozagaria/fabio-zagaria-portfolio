import { TestBed } from '@angular/core/testing';
import { ProjectUpdateComponent } from './project-update.component';

describe('ProjectUpdateComponent version links', () => {
  it('distinguishes the commit, the published release and the Git tag', () => {
    const fixture = TestBed.createComponent(ProjectUpdateComponent);
    const repo = 'https://github.com/fabiozagaria/example';
    fixture.componentRef.setInput('update', {
      datetime: '2026-12-01T10:00:00Z',
      dateLabel: '1 dicembre 2026',
      items: [
        {
          kind: 'Backend',
          hash: '0123456',
          message: 'A new commit',
          dateLabel: '1 dicembre 2026',
          url: `${repo}/commit/0123456`,
          release: { name: 'v1.0.0', url: `${repo}/releases/tag/v1.0.0` },
          versionTag: { name: 'v1.1.0-rc.1', url: `${repo}/tree/v1.1.0-rc.1` },
        },
        {
          kind: 'Frontend',
          hash: 'abcdef1',
          message: 'A commit without versions',
          dateLabel: '1 dicembre 2026',
          url: `${repo}/commit/abcdef1`,
        },
      ],
    });
    fixture.detectChanges();
    const rows = (fixture.nativeElement as HTMLElement).querySelectorAll('li');
    expect(Array.from(rows[0].querySelectorAll('a'), (link) => link.href)).toEqual([
      `${repo}/commit/0123456`,
      `${repo}/releases/tag/v1.0.0`,
      `${repo}/tree/v1.1.0-rc.1`,
    ]);
    expect(rows[1].querySelectorAll('a')).toHaveLength(1);
  });
});
