// The page is prerendered, so the server value is the build year.
// After mount, switch to the visitor's current year to stay accurate without a rebuild.
export function useCurrentYear() {
  const year = useState('current-year', () => new Date().getFullYear())

  onMounted(() => {
    year.value = new Date().getFullYear()
  })

  return year
}
