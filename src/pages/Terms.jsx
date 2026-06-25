import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-primary font-semibold mb-10 hover:underline">
          <ArrowLeft className="h-4 w-4" /> На главную
        </Link>
        <h1 className="font-display text-4xl font-bold text-ink mb-6">Условия использования</h1>
        <div className="prose text-muted leading-relaxed space-y-4">
          <p>Используя сайт Elan Clinic, вы соглашаетесь с настоящими условиями использования.</p>
          <p>Материалы сайта носят информационный характер и не являются медицинским советом. Перед любой процедурой необходима очная консультация с врачом.</p>
          <p>По всем вопросам: +7-777-590-65-53.</p>
        </div>
      </div>
    </div>
  )
}
