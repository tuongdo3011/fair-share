import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('Lỗi không xác định:', error)
  }

  handleReset = () => {
    window.localStorage.removeItem('fair-share:trips')
    window.location.href = '/'
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="text-lg font-medium text-slate-800">Đã có lỗi xảy ra</p>
        <p className="text-sm text-slate-500">
          Dữ liệu đã lưu có thể bị lỗi. Bạn có thể thử tải lại trang, hoặc xoá dữ liệu cũ nếu lỗi
          vẫn tiếp diễn.
        </p>
        <button
          type="button"
          onClick={this.handleReset}
          className="mt-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          Xoá dữ liệu & tải lại
        </button>
      </div>
    )
  }
}
