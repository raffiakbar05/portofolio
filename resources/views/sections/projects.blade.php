<section id="projects" class="projects-section">
  <div class="projects-head">
    <h2>Recent Works</h2>
  </div>

  <div class="projects-grid">
    @foreach ($projects as $index => $project)
      <a
        class="project-card reveal-card"
        style="--reveal-delay: {{ ($index % 3) * 80 }}ms;"
        href="{{ $project->link_url }}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="{{ $project->title }}, {{ $project->category }}. Buka proyek di tab baru"
      >
        <div class="project-card-image">
          <img
            src="{{ asset(ltrim($project->image_url, '/')) }}"
            alt="Tampilan proyek {{ $project->title }}"
            style="object-position: {{ $project->image_position ?: '50% 50%' }};"
            loading="lazy"
          />
        </div>
        <div class="project-card-details">
          <h3>{{ $project->title }}</h3>
          <p class="project-category">{{ $project->category }}</p>
          @if ($project->description)
            <p class="project-desc">{{ $project->description }}</p>
          @endif
        </div>
      </a>
    @endforeach
  </div>
</section>
