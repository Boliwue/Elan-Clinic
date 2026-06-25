import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-primary font-semibold mb-10 hover:underline">
          <ArrowLeft className="h-4 w-4" /> На главную
        </Link>
        <h1 className="font-display text-4xl font-bold text-ink mb-6">Политика конфиденциальности</h1>
        <div className="prose text-muted leading-relaxed space-y-4">
          <p>Elan Clinic уважает вашу конфиденциальность и обязуется защищать ваши персональные данные.</p>
          <p>Собранные данные используются исключительно для обработки вашего запроса на консультацию и не передаются третьим лицам.</p>
          <p>По вопросам конфиденциальности обращайтесь по номеру +7-777-590-65-53.</p>
        </div>
      </div>
    </div>
  )
}
