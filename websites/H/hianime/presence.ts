import { ActivityType, Assets } from 'premid'

const presence = new Presence({
  clientId: '1450495146046259270',
})

const browsingTimestamp = Math.floor(Date.now() / 1000)

enum ActivityAssets {
  Logo = 'https://play-lh.googleusercontent.com/yUlrO3h_6D48A6b5Xo1Ory44TeUVPDOKv5Af_wEvcJAandq4l6O1FkHtXyP1Z6KzQsOuabspBUterDl0iKFbrA', // Fallback
}

presence.on('UpdateData', async () => {
  const presenceData: PresenceData = {
    largeImageKey: ActivityAssets.Logo,
    smallImageKey: ActivityAssets.Logo,
    startTimestamp: browsingTimestamp,
    type: ActivityType.Watching,
  }

  const { href, pathname, search } = document.location
  const title = document.title

  switch (true) {
    case pathname === '/':
    case pathname === '/home':
      presenceData.details = 'Viewing Homepage'
      break

    case pathname === '/search':
      presenceData.details = `Searching: ${new URLSearchParams(search).get('keyword')?.replace(/\./g, ' ') || 'Unknown'}`
      break

    case pathname.includes('/genre/'):
      presenceData.details = `Viewing genre: ${pathname.split('/')[2]?.replace(/-/g, ' ')}`
      break

    case pathname.includes('/producer/'):
      presenceData.details = `Viewing producer: ${pathname.split('/')[2]?.replace(/-/g, ' ')}`
      break

    case pathname.includes('/watch/'): {
      const animeTitle =
        document.querySelector('.film-name a')?.textContent ||
        document.querySelector('.anisc-detail .film-name')?.textContent ||
        title.replace('Watch ', '').split(' online')[0]?.trim()

      const episodeElement = document.querySelector('.ssl-item.ep-item.active') || document.querySelector('.ep-item.active')
      const episodeNumber = episodeElement?.textContent?.trim() || search.match(/ep=(\d+)/)?.[1]

      const posterImg = document.querySelector<HTMLImageElement>('.film-poster img') ||
        document.querySelector<HTMLImageElement>('.anisc-poster .film-poster-img')
      const poster = posterImg?.src

      presenceData.details = animeTitle || document.title

      if (episodeNumber) {
        presenceData.state = `Episode ${episodeNumber}`
      }

      presenceData.largeImageKey = poster || ActivityAssets.Logo

      presenceData.buttons = [
        {
          label: 'Watch Anime',
          url: href,
        },
      ]
      break
    }

    case pathname.includes('/az-list'):
      presenceData.details = `Viewing AZ List: ${pathname.split('/')[2] || 'All'}`
      break

    case pathname === '/movie':
      presenceData.details = 'Browsing Movies'
      break

    case pathname === '/tv':
      presenceData.details = 'Browsing TV Series'
      break

    case pathname === '/most-popular':
      presenceData.details = 'Browsing Most Popular'
      break

    case pathname === '/top-airing':
      presenceData.details = 'Browsing Top Airing'
      break

    case pathname === '/new-season':
      presenceData.details = 'Browsing New Season'
      break

    case pathname === '/schedule':
      presenceData.details = 'Viewing Schedule'
      break

    case pathname.includes('/user/profile'):
      presenceData.details = 'Viewing Profile'
      break

    case pathname.includes('/user/settings'):
      presenceData.details = 'Viewing Settings'
      break

    case pathname.includes('/user/notification'):
      presenceData.details = 'Viewing Notifications'
      break

    case pathname.includes('/user/watch-list'):
      presenceData.details = 'Viewing Watch List'
      break

    case pathname.includes('/user/continue-watching'):
      presenceData.details = 'Viewing Continue Watching'
      break

    case pathname.includes('/community/board'):
      presenceData.details = 'Browsing Community'
      break

    case pathname === '/news':
      presenceData.details = 'Reading News'
      break

    case pathname.includes('/watch2gether'):
      presenceData.details = 'Using Watch2Gether'
      break

    default:
      presenceData.details = 'Browsing HiAnime'
      break
  }

  presence.setActivity(presenceData)
})
